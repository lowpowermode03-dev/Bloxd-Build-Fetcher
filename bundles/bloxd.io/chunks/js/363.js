export const id = 363;
export const ids = [363];
export const modules = {
  55126: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => hd,
      h: () => Ed,
      j: () => nd,
      m: () => Ww,
      n: () => qd,
      q: () => Sw,
      u: () => md
    });
    var sw = xw(55133),
      Kw = xw(55142),
      ow = xw(55153);
    class vw {
      constructor(ww, dw, xw, sw) {
        this.state = ww, this.pos = dw, this.explicit = xw, this.view = sw, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(ww) {
        let dw = (0, ow.kb)(this.state).resolveInner(this.pos, -1);
        for (; dw && ww.indexOf(dw.name) < 0;) dw = dw.parent;
        return dw ? {
          from: dw.from,
          to: this.pos,
          text: this.state.sliceDoc(dw.from, this.pos),
          type: dw.type
        } : null
      }
      matchBefore(ww) {
        let dw = this.state.doc.lineAt(this.pos),
          xw = Math.max(dw.from, this.pos - 250),
          sw = dw.text.slice(xw - dw.from, this.pos - dw.from),
          Kw = sw.search(bw(ww, !1));
        return Kw < 0 ? null : {
          from: xw + Kw,
          to: this.pos,
          text: sw.slice(Kw)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(ww, dw, xw) {
        "abort" == ww && this.abortListeners && (this.abortListeners.push(dw), xw && xw.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function Ow(ww) {
      let dw = Object.keys(ww).join(""),
        xw = /\w/.test(dw);
      return xw && (dw = dw.replace(/\w/g, "")), `[${xw?"\\w":""}${dw.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function Ww(ww) {
      let dw = ww.map((ww => "string" == typeof ww ? {
          label: ww
        } : ww)),
        [xw, sw] = dw.every((ww => /^\w+$/.test(ww.label))) ? [/\w*$/, /\w+$/] : function(ww) {
          let dw = Object.create(null),
            xw = Object.create(null);
          for (let {
              label: Kw
            }
            of ww) {
            dw[Kw[0]] = !0;
            for (let ww = 1; ww < Kw.length; ww++) xw[Kw[ww]] = !0
          }
          let sw = Ow(dw) + Ow(xw) + "*$";
          return [new RegExp("^" + sw), new RegExp(sw)]
        }(dw);
      return ww => {
        let Kw = ww.matchBefore(sw);
        return Kw || ww.explicit ? {
          from: Kw ? Kw.from : ww.pos,
          options: dw,
          validFor: xw
        } : null
      }
    }

    function Sw(ww, dw) {
      return xw => {
        for (let dw = (0, ow.kb)(xw.state).resolveInner(xw.pos, -1); dw; dw = dw.parent) {
          if (ww.indexOf(dw.name) > -1) return null;
          if (dw.type.isTop) break
        }
        return dw(xw)
      }
    }
    class Cw {
      constructor(ww, dw, xw, sw) {
        this.completion = ww, this.source = dw, this.match = xw, this.score = sw
      }
    }

    function Hw(ww) {
      return ww.selection.main.from
    }

    function bw(ww, dw) {
      var xw;
      let {
        source: sw
      } = ww, Kw = dw && "^" != sw[0], ow = "$" != sw[sw.length - 1];
      return Kw || ow ? new RegExp(`${Kw?"^":""}(?:${sw})${ow?"$":""}`, null !== (xw = ww.flags) && void 0 !== xw ? xw : ww.ignoreCase ? "i" : "") : ww
    }
    const mw = sw.d.define();

    function Dw(ww, dw, xw, Kw) {
      let {
        main: ow
      } = ww.selection, vw = xw - ow.from, Ow = Kw - ow.from;
      return {
        ...ww.changeByRange((Ww => {
          if (Ww != ow && xw != Kw && ww.sliceDoc(Ww.from + vw, Ww.from + Ow) != ww.sliceDoc(xw, Kw)) return {
            range: Ww
          };
          let Sw = ww.toText(dw);
          return {
            changes: {
              from: Ww.from + vw,
              to: Kw == ow.from ? Ww.to : Ww.from + Ow,
              insert: Sw
            },
            range: sw.k.cursor(Ww.from + vw + Sw.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const Yw = new WeakMap;

    function tw(ww) {
      if (!Array.isArray(ww)) return ww;
      let dw = Yw.get(ww);
      return dw || Yw.set(ww, dw = Ww(ww)), dw
    }
    const Mw = sw.B.define(),
      nw = sw.B.define();
    class Vw {
      constructor(ww) {
        this.pattern = ww, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let dw = 0; dw < ww.length;) {
          let xw = (0, sw.K)(ww, dw),
            Kw = (0, sw.O)(xw);
          this.chars.push(xw);
          let ow = ww.slice(dw, dw + Kw),
            vw = ow.toUpperCase();
          this.folded.push((0, sw.K)(vw == ow ? ow.toLowerCase() : vw, 0)), dw += Kw
        }
        this.astral = ww.length != this.chars.length
      }
      ret(ww, dw) {
        return this.score = ww, this.matched = dw, this
      }
      match(ww) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (ww.length < this.pattern.length) return null;
        let {
          chars: dw,
          folded: xw,
          any: Kw,
          precise: ow,
          byWord: vw
        } = this;
        if (1 == dw.length) {
          let Kw = (0, sw.K)(ww, 0),
            ow = (0, sw.O)(Kw),
            vw = ow == ww.length ? 0 : -100;
          if (Kw == dw[0]);
          else {
            if (Kw != xw[0]) return null;
            vw += -200
          }
          return this.ret(vw, [0, ow])
        }
        let Ow = ww.indexOf(this.pattern);
        if (0 == Ow) return this.ret(ww.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let Ww = dw.length,
          Sw = 0;
        if (Ow < 0) {
          for (let ow = 0, vw = Math.min(ww.length, 200); ow < vw && Sw < Ww;) {
            let vw = (0, sw.K)(ww, ow);
            vw != dw[Sw] && vw != xw[Sw] || (Kw[Sw++] = ow), ow += (0, sw.O)(vw)
          }
          if (Sw < Ww) return null
        }
        let Cw = 0,
          Hw = 0,
          bw = !1,
          mw = 0,
          Dw = -1,
          Yw = -1,
          tw = /[a-z]/.test(ww),
          Mw = !0;
        for (let nw = 0, Vw = Math.min(ww.length, 200), Iw = 0; nw < Vw && Hw < Ww;) {
          let Kw = (0, sw.K)(ww, nw);
          Ow < 0 && (Cw < Ww && Kw == dw[Cw] && (ow[Cw++] = nw), mw < Ww && (Kw == dw[mw] || Kw == xw[mw] ? (0 == mw && (Dw = nw), Yw = nw + 1, mw++) : mw = 0));
          let Sw, Vw = Kw < 255 ? Kw >= 48 && Kw <= 57 || Kw >= 97 && Kw <= 122 ? 2 : Kw >= 65 && Kw <= 90 ? 1 : 0 : (Sw = (0, sw.Z)(Kw)) != Sw.toLowerCase() ? 1 : Sw != Sw.toUpperCase() ? 2 : 0;
          (!nw || 1 == Vw && tw || 0 == Iw && 0 != Vw) && (dw[Hw] == Kw || xw[Hw] == Kw && (bw = !0) ? vw[Hw++] = nw : vw.length && (Mw = !1)), Iw = Vw, nw += (0, sw.O)(Kw)
        }
        return Hw == Ww && 0 == vw[0] && Mw ? this.result((bw ? -200 : 0) - 100, vw, ww) : mw == Ww && 0 == Dw ? this.ret(-200 - ww.length + (Yw == ww.length ? 0 : -100), [0, Yw]) : Ow > -1 ? this.ret(-700 - ww.length, [Ow, Ow + this.pattern.length]) : mw == Ww ? this.ret(-900 - ww.length, [Dw, Yw]) : Hw == Ww ? this.result((bw ? -200 : 0) - 100 - 700 + (Mw ? 0 : -1100), vw, ww) : 2 == dw.length ? null : this.result((Kw[0] ? -700 : 0) - 200 - 1100, Kw, ww)
      }
      result(ww, dw, xw) {
        let Kw = [],
          ow = 0;
        for (let vw of dw) {
          let ww = vw + (this.astral ? (0, sw.O)((0, sw.K)(xw, vw)) : 1);
          ow && Kw[ow - 1] == vw ? Kw[ow - 1] = ww : (Kw[ow++] = vw, Kw[ow++] = ww)
        }
        return this.ret(ww - xw.length, Kw)
      }
    }
    class Iw {
      constructor(ww) {
        this.pattern = ww, this.matched = [], this.score = 0, this.folded = ww.toLowerCase()
      }
      match(ww) {
        if (ww.length < this.pattern.length) return null;
        let dw = ww.slice(0, this.pattern.length),
          xw = dw == this.pattern ? 0 : dw.toLowerCase() == this.folded ? -200 : null;
        return null == xw ? null : (this.matched = [0, dw.length], this.score = xw + (ww.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const Nw = sw.m.define({
      combine: ww => (0, sw.Q)(ww, {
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
        positionInfo: yw,
        filterStrict: !1,
        compareCompletions: (ww, dw) => (ww.sortText || ww.label).localeCompare(dw.sortText || dw.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (ww, dw) => ww && dw,
        closeOnBlur: (ww, dw) => ww && dw,
        icons: (ww, dw) => ww && dw,
        tooltipClass: (ww, dw) => xw => Pw(ww(xw), dw(xw)),
        optionClass: (ww, dw) => xw => Pw(ww(xw), dw(xw)),
        addToOptions: (ww, dw) => ww.concat(dw),
        filterStrict: (ww, dw) => ww || dw
      })
    });

    function Pw(ww, dw) {
      return ww ? dw ? ww + " " + dw : ww : dw
    }

    function yw(ww, dw, xw, sw, ow, vw) {
      let Ow, Ww, Sw = ww.textDirection == Kw.f.RTL,
        Cw = Sw,
        Hw = !1,
        bw = "top",
        mw = dw.left - ow.left,
        Dw = ow.right - dw.right,
        Yw = sw.right - sw.left,
        tw = sw.bottom - sw.top;
      if (Cw && mw < Math.min(Yw, Dw) ? Cw = !1 : !Cw && Dw < Math.min(Yw, mw) && (Cw = !0), Yw <= (Cw ? mw : Dw)) Ow = Math.max(ow.top, Math.min(xw.top, ow.bottom - tw)) - dw.top, Ww = Math.min(400, Cw ? mw : Dw);
      else {
        Hw = !0, Ww = Math.min(400, (Sw ? dw.right : ow.right - dw.left) - 30);
        let ww = ow.bottom - dw.bottom;
        ww >= tw || ww > dw.top ? Ow = xw.bottom - dw.top : (bw = "bottom", Ow = dw.bottom - xw.top)
      }
      return {
        style: `${bw}: ${Ow/((dw.bottom-dw.top)/vw.offsetHeight)}px; max-width: ${Ww/((dw.right-dw.left)/vw.offsetWidth)}px`,
        class: "cm-completionInfo-" + (Hw ? Sw ? "left-narrow" : "right-narrow" : Cw ? "left" : "right")
      }
    }
    const Ew = sw.B.define();

    function fw(ww, dw, xw) {
      if (ww <= xw) return {
        from: 0,
        to: ww
      };
      if (dw < 0 && (dw = 0), dw <= ww >> 1) {
        let ww = Math.floor(dw / xw);
        return {
          from: ww * xw,
          to: (ww + 1) * xw
        }
      }
      let sw = Math.floor((ww - dw) / xw);
      return {
        from: ww - (sw + 1) * xw,
        to: ww - sw * xw
      }
    }
    class Jw {
      constructor(ww, dw, xw) {
        this.view = ww, this.stateField = dw, this.applyCompletion = xw, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: ww => this.placeInfo(ww),
          key: this
        }, this.space = null, this.currentClass = "";
        let sw = ww.state.field(dw),
          {
            options: Kw,
            selected: ow
          } = sw.open,
          vw = ww.state.facet(Nw);
        this.optionContent = function(ww) {
          let dw = ww.addToOptions.slice();
          return ww.icons && dw.push({
            render(ww) {
              let dw = document.createElement("div");
              return dw.classList.add("cm-completionIcon"), ww.type && dw.classList.add(...ww.type.split(/\s+/g).map((ww => "cm-completionIcon-" + ww))), dw.setAttribute("aria-hidden", "true"), dw
            },
            position: 20
          }), dw.push({
            render(ww, dw, xw, sw) {
              let Kw = document.createElement("span");
              Kw.className = "cm-completionLabel";
              let ow = ww.displayLabel || ww.label,
                vw = 0;
              for (let Ow = 0; Ow < sw.length;) {
                let ww = sw[Ow++],
                  dw = sw[Ow++];
                ww > vw && Kw.appendChild(document.createTextNode(ow.slice(vw, ww)));
                let xw = Kw.appendChild(document.createElement("span"));
                xw.appendChild(document.createTextNode(ow.slice(ww, dw))), xw.className = "cm-completionMatchedText", vw = dw
              }
              return vw < ow.length && Kw.appendChild(document.createTextNode(ow.slice(vw))), Kw
            },
            position: 50
          }, {
            render(ww) {
              if (!ww.detail) return null;
              let dw = document.createElement("span");
              return dw.className = "cm-completionDetail", dw.textContent = ww.detail, dw
            },
            position: 80
          }), dw.sort(((ww, dw) => ww.position - dw.position)).map((ww => ww.render))
        }(vw), this.optionClass = vw.optionClass, this.tooltipClass = vw.tooltipClass, this.range = fw(Kw.length, ow, vw.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(ww.state), this.dom.addEventListener("mousedown", (xw => {
          let {
            options: sw
          } = ww.state.field(dw).open;
          for (let dw, Kw = xw.target; Kw && Kw != this.dom; Kw = Kw.parentNode)
            if ("LI" == Kw.nodeName && (dw = /-(\d+)$/.exec(Kw.id)) && +dw[1] < sw.length) return this.applyCompletion(ww, sw[+dw[1]]), void xw.preventDefault();
          if (xw.target == this.list) {
            let dw = this.list.classList.contains("cm-completionListIncompleteTop") && xw.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && xw.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != dw && (ww.dispatch({
              effects: Ew.of(dw)
            }), xw.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (dw => {
          let xw = ww.state.field(this.stateField, !1);
          xw && xw.tooltip && ww.state.facet(Nw).closeOnBlur && dw.relatedTarget != ww.contentDOM && ww.dispatch({
            effects: nw.of(null)
          })
        })), this.showOptions(Kw, sw.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(ww, dw) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(ww, dw, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(ww) {
        var dw;
        let xw = ww.state.field(this.stateField),
          sw = ww.startState.field(this.stateField);
        if (this.updateTooltipClass(ww.state), xw != sw) {
          let {
            options: Kw,
            selected: ow,
            disabled: vw
          } = xw.open;
          sw.open && sw.open.options == Kw || (this.range = fw(Kw.length, ow, ww.state.facet(Nw).maxRenderedOptions), this.showOptions(Kw, xw.id)), this.updateSel(), vw != (null === (dw = sw.open) || void 0 === dw ? void 0 : dw.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!vw)
        }
      }
      updateTooltipClass(ww) {
        let dw = this.tooltipClass(ww);
        if (dw != this.currentClass) {
          for (let ww of this.currentClass.split(" ")) ww && this.dom.classList.remove(ww);
          for (let ww of dw.split(" ")) ww && this.dom.classList.add(ww);
          this.currentClass = dw
        }
      }
      positioned(ww) {
        this.space = ww, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let ww = this.view.state.field(this.stateField),
          dw = ww.open;
        (dw.selected > -1 && dw.selected < this.range.from || dw.selected >= this.range.to) && (this.range = fw(dw.options.length, dw.selected, this.view.state.facet(Nw).maxRenderedOptions), this.showOptions(dw.options, ww.id));
        let xw = this.updateSelectedOption(dw.selected);
        if (xw) {
          this.destroyInfo();
          let {
            completion: sw
          } = dw.options[dw.selected], {
            info: ow
          } = sw;
          if (!ow) return;
          let vw = "string" === typeof ow ? document.createTextNode(ow) : ow(sw);
          if (!vw) return;
          "then" in vw ? vw.then((dw => {
            dw && this.view.state.field(this.stateField, !1) == ww && this.addInfoPane(dw, sw)
          })).catch((ww => (0, Kw.Y)(this.view.state, ww, "completion info"))) : (this.addInfoPane(vw, sw), xw.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(ww, dw) {
        this.destroyInfo();
        let xw = this.info = document.createElement("div");
        if (xw.className = "cm-tooltip cm-completionInfo", xw.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != ww.nodeType) xw.appendChild(ww), this.infoDestroy = null;
        else {
          let {
            dom: dw,
            destroy: sw
          } = ww;
          xw.appendChild(dw), this.infoDestroy = sw || null
        }
        this.dom.appendChild(xw), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(ww) {
        let dw = null;
        for (let xw = this.list.firstChild, sw = this.range.from; xw; xw = xw.nextSibling, sw++) "LI" == xw.nodeName && xw.id ? sw == ww ? xw.hasAttribute("aria-selected") || (xw.setAttribute("aria-selected", "true"), dw = xw) : xw.hasAttribute("aria-selected") && (xw.removeAttribute("aria-selected"), xw.removeAttribute("aria-describedby")) : sw--;
        return dw && function(ww, dw) {
          let xw = ww.getBoundingClientRect(),
            sw = dw.getBoundingClientRect(),
            Kw = xw.height / ww.offsetHeight;
          sw.top < xw.top ? ww.scrollTop -= (xw.top - sw.top) / Kw : sw.bottom > xw.bottom && (ww.scrollTop += (sw.bottom - xw.bottom) / Kw)
        }(this.list, dw), dw
      }
      measureInfo() {
        let ww = this.dom.querySelector("[aria-selected]");
        if (!ww || !this.info) return null;
        let dw = this.dom.getBoundingClientRect(),
          xw = this.info.getBoundingClientRect(),
          sw = ww.getBoundingClientRect(),
          Kw = this.space;
        if (!Kw) {
          let ww = this.dom.ownerDocument.documentElement;
          Kw = {
            left: 0,
            top: 0,
            right: ww.clientWidth,
            bottom: ww.clientHeight
          }
        }
        return sw.top > Math.min(Kw.bottom, dw.bottom) - 10 || sw.bottom < Math.max(Kw.top, dw.top) + 10 ? null : this.view.state.facet(Nw).positionInfo(this.view, dw, sw, xw, Kw, this.dom)
      }
      placeInfo(ww) {
        this.info && (ww ? (ww.style && (this.info.style.cssText = ww.style), this.info.className = "cm-tooltip cm-completionInfo " + (ww.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(ww, dw, xw) {
        const sw = document.createElement("ul");
        sw.id = dw, sw.setAttribute("role", "listbox"), sw.setAttribute("aria-expanded", "true"), sw.setAttribute("aria-label", this.view.state.phrase("Completions")), sw.addEventListener("mousedown", (ww => {
          ww.target == sw && ww.preventDefault()
        }));
        let Kw = null;
        for (let ow = xw.from; ow < xw.to; ow++) {
          let {
            completion: vw,
            match: Ow
          } = ww[ow], {
            section: Ww
          } = vw;
          if (Ww) {
            let ww = "string" == typeof Ww ? Ww : Ww.name;
            if (ww != Kw && (ow > xw.from || 0 == xw.from))
              if (Kw = ww, "string" != typeof Ww && Ww.header) sw.appendChild(Ww.header(Ww));
              else {
                sw.appendChild(document.createElement("completion-section")).textContent = ww
              }
          }
          const Sw = sw.appendChild(document.createElement("li"));
          Sw.id = dw + "-" + ow, Sw.setAttribute("role", "option");
          let Cw = this.optionClass(vw);
          Cw && (Sw.className = Cw);
          for (let ww of this.optionContent) {
            let dw = ww(vw, this.view.state, this.view, Ow);
            dw && Sw.appendChild(dw)
          }
        }
        return xw.from && sw.classList.add("cm-completionListIncompleteTop"), xw.to < ww.length && sw.classList.add("cm-completionListIncompleteBottom"), sw
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function pw(ww, dw) {
      return xw => new Jw(xw, ww, dw)
    }

    function Tw(ww) {
      return 100 * (ww.boost || 0) + (ww.apply ? 10 : 0) + (ww.info ? 5 : 0) + (ww.type ? 1 : 0)
    }
    class Uw {
      constructor(ww, dw, xw, sw, Kw, ow) {
        this.options = ww, this.attrs = dw, this.tooltip = xw, this.timestamp = sw, this.selected = Kw, this.disabled = ow
      }
      setSelected(ww, dw) {
        return ww == this.selected || ww >= this.options.length ? this : new Uw(this.options, jw(dw, ww), this.tooltip, this.timestamp, ww, this.disabled)
      }
      static build(ww, dw, xw, sw, Kw, ow) {
        if (sw && !ow && ww.some((ww => ww.isPending))) return sw.setDisabled();
        let vw = function(ww, dw) {
          let xw = [],
            sw = null,
            Kw = null,
            ow = ww => {
              xw.push(ww);
              let {
                section: dw
              } = ww.completion;
              if (dw) {
                sw || (sw = []);
                let ww = "string" == typeof dw ? dw : dw.name;
                sw.some((dw => dw.name == ww)) || sw.push("string" == typeof dw ? {
                  name: ww
                } : dw)
              }
            },
            vw = dw.facet(Nw);
          for (let Hw of ww)
            if (Hw.hasResult()) {
              let ww = Hw.result.getMatch;
              if (!1 === Hw.result.filter)
                for (let dw of Hw.result.options) ow(new Cw(dw, Hw.source, ww ? ww(dw) : [], 1e9 - xw.length));
              else {
                let xw, sw = dw.sliceDoc(Hw.from, Hw.to),
                  Ow = vw.filterStrict ? new Iw(sw) : new Vw(sw);
                for (let dw of Hw.result.options)
                  if (xw = Ow.match(dw.label)) {
                    let sw = dw.displayLabel ? ww ? ww(dw, xw.matched) : [] : xw.matched,
                      vw = xw.score + (dw.boost || 0);
                    if (ow(new Cw(dw, Hw.source, sw, vw)), "object" == typeof dw.section && "dynamic" === dw.section.rank) {
                      let {
                        name: ww
                      } = dw.section;
                      Kw || (Kw = Object.create(null)), Kw[ww] = Math.max(vw, Kw[ww] || -1e9)
                    }
                  }
              }
            } if (sw) {
            let ww = Object.create(null),
              dw = 0,
              ow = (ww, dw) => ("dynamic" === ww.rank && "dynamic" === dw.rank ? Kw[dw.name] - Kw[ww.name] : 0) || ("number" == typeof ww.rank ? ww.rank : 1e9) - ("number" == typeof dw.rank ? dw.rank : 1e9) || (ww.name < dw.name ? -1 : 1);
            for (let xw of sw.sort(ow)) dw -= 1e5, ww[xw.name] = dw;
            for (let sw of xw) {
              let {
                section: dw
              } = sw.completion;
              dw && (sw.score += ww["string" == typeof dw ? dw : dw.name])
            }
          }
          let Ow = [],
            Ww = null,
            Sw = vw.compareCompletions;
          for (let Cw of xw.sort(((ww, dw) => dw.score - ww.score || Sw(ww.completion, dw.completion)))) {
            let ww = Cw.completion;
            !Ww || Ww.label != ww.label || Ww.detail != ww.detail || null != Ww.type && null != ww.type && Ww.type != ww.type || Ww.apply != ww.apply || Ww.boost != ww.boost ? Ow.push(Cw) : Tw(Cw.completion) > Tw(Ww) && (Ow[Ow.length - 1] = Cw), Ww = Cw.completion
          }
          return Ow
        }(ww, dw);
        if (!vw.length) return sw && ww.some((ww => ww.isPending)) ? sw.setDisabled() : null;
        let Ow = dw.facet(Nw).selectOnOpen ? 0 : -1;
        if (sw && sw.selected != Ow && -1 != sw.selected) {
          let ww = sw.options[sw.selected].completion;
          for (let dw = 0; dw < vw.length; dw++)
            if (vw[dw].completion == ww) {
              Ow = dw;
              break
            }
        }
        return new Uw(vw, jw(xw, Ow), {
          pos: ww.reduce(((ww, dw) => dw.hasResult() ? Math.min(ww, dw.from) : ww), 1e8),
          create: Rw,
          above: Kw.aboveCursor
        }, sw ? sw.timestamp : Date.now(), Ow, !1)
      }
      map(ww) {
        return new Uw(this.options, this.attrs, {
          ...this.tooltip,
          pos: ww.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new Uw(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class iw {
      constructor(ww, dw, xw) {
        this.active = ww, this.id = dw, this.open = xw
      }
      static start() {
        return new iw(hw, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(ww) {
        let {
          state: dw
        } = ww, xw = dw.facet(Nw), sw = (xw.override || dw.languageDataAt("autocomplete", Hw(dw)).map(tw)).map((dw => (this.active.find((ww => ww.source == dw)) || new uw(dw, this.active.some((ww => 0 != ww.state)) ? 1 : 0)).update(ww, xw)));
        sw.length == this.active.length && sw.every(((ww, dw) => ww == this.active[dw])) && (sw = this.active);
        let Kw = this.open,
          ow = ww.effects.some((ww => ww.is(lw)));
        Kw && ww.docChanged && (Kw = Kw.map(ww.changes)), ww.selection || sw.some((dw => dw.hasResult() && ww.changes.touchesRange(dw.from, dw.to))) || ! function(ww, dw) {
          if (ww == dw) return !0;
          for (let xw = 0, sw = 0;;) {
            for (; xw < ww.length && !ww[xw].hasResult();) xw++;
            for (; sw < dw.length && !dw[sw].hasResult();) sw++;
            let Kw = xw == ww.length,
              ow = sw == dw.length;
            if (Kw || ow) return Kw == ow;
            if (ww[xw++].result != dw[sw++].result) return !1
          }
        }(sw, this.active) || ow ? Kw = Uw.build(sw, dw, this.id, Kw, xw, ow) : Kw && Kw.disabled && !sw.some((ww => ww.isPending)) && (Kw = null), !Kw && sw.every((ww => !ww.isPending)) && sw.some((ww => ww.hasResult())) && (sw = sw.map((ww => ww.hasResult() ? new uw(ww.source, 0) : ww)));
        for (let vw of ww.effects) vw.is(Ew) && (Kw = Kw && Kw.setSelected(vw.value, this.id));
        return sw == this.active && Kw == this.open ? this : new iw(sw, this.id, Kw)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? aw : Aw
      }
    }
    const aw = {
        "aria-autocomplete": "list"
      },
      Aw = {};

    function jw(ww, dw) {
      let xw = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": ww
      };
      return dw > -1 && (xw["aria-activedescendant"] = ww + "-" + dw), xw
    }
    const hw = [];

    function qw(ww, dw) {
      if (ww.isUserEvent("input.complete")) {
        let xw = ww.annotation(mw);
        if (xw && dw.activateOnCompletion(xw)) return 12
      }
      let xw = ww.isUserEvent("input.type");
      return xw && dw.activateOnTyping ? 5 : xw ? 1 : ww.isUserEvent("delete.backward") ? 2 : ww.selection ? 8 : ww.docChanged ? 16 : 0
    }
    class uw {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = ww, this.state = dw, this.explicit = xw
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(ww, dw) {
        let xw = qw(ww, dw),
          sw = this;
        (8 & xw || 16 & xw && this.touches(ww)) && (sw = new uw(sw.source, 0)), 4 & xw && 0 == sw.state && (sw = new uw(this.source, 1)), sw = sw.updateFor(ww, xw);
        for (let Kw of ww.effects)
          if (Kw.is(Mw)) sw = new uw(sw.source, 1, Kw.value);
          else if (Kw.is(nw)) sw = new uw(sw.source, 0);
        else if (Kw.is(lw))
          for (let ww of Kw.value) ww.source == sw.source && (sw = ww);
        return sw
      }
      updateFor(ww, dw) {
        return this.map(ww.changes)
      }
      map(ww) {
        return this
      }
      touches(ww) {
        return ww.changes.touchesRange(Hw(ww.state))
      }
    }
    class rw extends uw {
      constructor(ww, dw, xw, sw, Kw, ow) {
        super(ww, 3, dw), this.limit = xw, this.result = sw, this.from = Kw, this.to = ow
      }
      hasResult() {
        return !0
      }
      updateFor(ww, dw) {
        var xw;
        if (!(3 & dw)) return this.map(ww.changes);
        let sw = this.result;
        sw.map && !ww.changes.empty && (sw = sw.map(sw, ww.changes));
        let Kw = ww.changes.mapPos(this.from),
          ow = ww.changes.mapPos(this.to, 1),
          Ow = Hw(ww.state);
        if (Ow > ow || !sw || 2 & dw && (Hw(ww.startState) == this.from || Ow < this.limit)) return new uw(this.source, 4 & dw ? 1 : 0);
        let Ww = ww.changes.mapPos(this.limit);
        return function(ww, dw, xw, sw) {
          if (!ww) return !1;
          let Kw = dw.sliceDoc(xw, sw);
          return "function" == typeof ww ? ww(Kw, xw, sw, dw) : bw(ww, !0).test(Kw)
        }(sw.validFor, ww.state, Kw, ow) ? new rw(this.source, this.explicit, Ww, sw, Kw, ow) : sw.update && (sw = sw.update(sw, Kw, ow, new vw(ww.state, Ow, !1))) ? new rw(this.source, this.explicit, Ww, sw, sw.from, null !== (xw = sw.to) && void 0 !== xw ? xw : Hw(ww.state)) : new uw(this.source, 1, this.explicit)
      }
      map(ww) {
        if (ww.empty) return this;
        return (this.result.map ? this.result.map(this.result, ww) : this.result) ? new rw(this.source, this.explicit, ww.mapPos(this.limit), this.result, ww.mapPos(this.from), ww.mapPos(this.to, 1)) : new uw(this.source, 0)
      }
      touches(ww) {
        return ww.changes.touchesRange(this.from, this.to)
      }
    }
    const lw = sw.B.define({
        map: (ww, dw) => ww.map((ww => ww.map(dw)))
      }),
      kw = sw.F.define({
        create: () => iw.start(),
        update: (ww, dw) => ww.update(dw),
        provide: ww => [Kw.kb.from(ww, (ww => ww.tooltip)), Kw.g.contentAttributes.from(ww, (ww => ww.attrs))]
      });

    function Qw(ww, dw) {
      const xw = dw.completion.apply || dw.completion.label;
      let sw = ww.state.field(kw).active.find((ww => ww.source == dw.source));
      return sw instanceof rw && ("string" == typeof xw ? ww.dispatch({
        ...Dw(ww.state, xw, sw.from, sw.to),
        annotations: mw.of(dw.completion)
      }) : xw(ww, dw.completion, sw.from, sw.to), !0)
    }
    const Rw = pw(kw, Qw);

    function zw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return xw => {
        let sw = xw.state.field(kw, !1);
        if (!sw || !sw.open || sw.open.disabled || Date.now() - sw.open.timestamp < xw.state.facet(Nw).interactionDelay) return !1;
        let ow, vw = 1;
        "page" == dw && (ow = (0, Kw.B)(xw, sw.open.tooltip)) && (vw = Math.max(2, Math.floor(ow.dom.offsetHeight / ow.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: Ow
        } = sw.open.options, Ww = sw.open.selected > -1 ? sw.open.selected + vw * (ww ? 1 : -1) : ww ? 0 : Ow - 1;
        return Ww < 0 ? Ww = "page" == dw ? 0 : Ow - 1 : Ww >= Ow && (Ww = "page" == dw ? Ow - 1 : 0), xw.dispatch({
          effects: Ew.of(Ww)
        }), !0
      }
    }
    const ew = ww => !!ww.state.field(kw, !1) && (ww.dispatch({
      effects: Mw.of(!0)
    }), !0);
    class Gw {
      constructor(ww, dw) {
        this.active = ww, this.context = dw, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const Fw = Kw.j.fromClass(class {
        constructor(ww) {
          this.view = ww, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let dw of ww.state.field(kw).active) dw.isPending && this.startQuery(dw)
        }
        update(ww) {
          let dw = ww.state.field(kw),
            xw = ww.state.facet(Nw);
          if (!ww.selectionSet && !ww.docChanged && ww.startState.field(kw) == dw) return;
          let sw = ww.transactions.some((ww => {
            let dw = qw(ww, xw);
            return 8 & dw || (ww.selection || ww.docChanged) && !(3 & dw)
          }));
          for (let Ow = 0; Ow < this.running.length; Ow++) {
            let dw = this.running[Ow];
            if (sw || dw.context.abortOnDocChange && ww.docChanged || dw.updates.length + ww.transactions.length > 50 && Date.now() - dw.time > 1e3) {
              for (let ww of dw.context.abortListeners) try {
                ww()
              } catch (vw) {
                (0, Kw.Y)(this.view.state, vw)
              }
              dw.context.abortListeners = null, this.running.splice(Ow--, 1)
            } else dw.updates.push(...ww.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), ww.transactions.some((ww => ww.effects.some((ww => ww.is(Mw))))) && (this.pendingStart = !0);
          let ow = this.pendingStart ? 50 : xw.activateOnTypingDelay;
          if (this.debounceUpdate = dw.active.some((ww => ww.isPending && !this.running.some((dw => dw.active.source == ww.source)))) ? setTimeout((() => this.startUpdate()), ow) : -1, 0 != this.composing)
            for (let Kw of ww.transactions) Kw.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && Kw.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: ww
          } = this.view, dw = ww.field(kw);
          for (let xw of dw.active) xw.isPending && !this.running.some((ww => ww.active.source == xw.source)) && this.startQuery(xw);
          this.running.length && dw.open && dw.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Nw).updateSyncTime))
        }
        startQuery(ww) {
          let {
            state: dw
          } = this.view, xw = Hw(dw), sw = new vw(dw, xw, ww.explicit, this.view), ow = new Gw(ww, sw);
          this.running.push(ow), Promise.resolve(ww.source(sw)).then((ww => {
            ow.context.aborted || (ow.done = ww || null, this.scheduleAccept())
          }), (ww => {
            this.view.dispatch({
              effects: nw.of(null)
            }), (0, Kw.Y)(this.view.state, ww)
          }))
        }
        scheduleAccept() {
          this.running.every((ww => void 0 !== ww.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Nw).updateSyncTime))
        }
        accept() {
          var ww;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let dw = [],
            xw = this.view.state.facet(Nw),
            sw = this.view.state.field(kw);
          for (let Kw = 0; Kw < this.running.length; Kw++) {
            let ow = this.running[Kw];
            if (void 0 === ow.done) continue;
            if (this.running.splice(Kw--, 1), ow.done) {
              let sw = Hw(ow.updates.length ? ow.updates[0].startState : this.view.state),
                Kw = Math.min(sw, ow.done.from + (ow.active.explicit ? 0 : 1)),
                vw = new rw(ow.active.source, ow.active.explicit, Kw, ow.done, ow.done.from, null !== (ww = ow.done.to) && void 0 !== ww ? ww : sw);
              for (let ww of ow.updates) vw = vw.update(ww, xw);
              if (vw.hasResult()) {
                dw.push(vw);
                continue
              }
            }
            let vw = sw.active.find((ww => ww.source == ow.active.source));
            if (vw && vw.isPending)
              if (null == ow.done) {
                let ww = new uw(ow.active.source, 0);
                for (let dw of ow.updates) ww = ww.update(dw, xw);
                ww.isPending || dw.push(ww)
              } else this.startQuery(vw)
          }(dw.length || sw.open && sw.open.disabled) && this.view.dispatch({
            effects: lw.of(dw)
          })
        }
      }, {
        eventHandlers: {
          blur(ww) {
            let dw = this.view.state.field(kw, !1);
            if (dw && dw.tooltip && this.view.state.facet(Nw).closeOnBlur) {
              let xw = dw.open && (0, Kw.B)(this.view, dw.open.tooltip);
              xw && xw.dom.contains(ww.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: nw.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: Mw.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      Zw = "object" == typeof navigator && /Win/.test(navigator.platform),
      Xw = sw.r.highest(Kw.g.domEventHandlers({
        keydown(ww, dw) {
          let xw = dw.state.field(kw, !1);
          if (!xw || !xw.open || xw.open.disabled || xw.open.selected < 0 || ww.key.length > 1 || ww.ctrlKey && (!Zw || !ww.altKey) || ww.metaKey) return !1;
          let sw = xw.open.options[xw.open.selected],
            Kw = xw.active.find((ww => ww.source == sw.source)),
            ow = sw.completion.commitCharacters || Kw.result.commitCharacters;
          return ow && ow.indexOf(ww.key) > -1 && Qw(dw, sw), !1
        }
      })),
      Bw = Kw.g.baseTheme({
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
    class Lw {
      constructor(ww, dw, xw, sw) {
        this.field = ww, this.line = dw, this.from = xw, this.to = sw
      }
    }
    class gw {
      constructor(ww, dw, xw) {
        this.field = ww, this.from = dw, this.to = xw
      }
      map(ww) {
        let dw = ww.mapPos(this.from, -1, sw.p.TrackDel),
          xw = ww.mapPos(this.to, 1, sw.p.TrackDel);
        return null == dw || null == xw ? null : new gw(this.field, dw, xw)
      }
    }
    class wd {
      constructor(ww, dw) {
        this.lines = ww, this.fieldPositions = dw
      }
      instantiate(ww, dw) {
        let xw = [],
          sw = [dw],
          Kw = ww.doc.lineAt(dw),
          vw = /^\s*/.exec(Kw.text)[0];
        for (let Ww of this.lines) {
          if (xw.length) {
            let xw = vw,
              Kw = /^\t*/.exec(Ww)[0].length;
            for (let dw = 0; dw < Kw; dw++) xw += ww.facet(ow.bb);
            sw.push(dw + xw.length - Kw), Ww = xw + Ww.slice(Kw)
          }
          xw.push(Ww), dw += Ww.length + 1
        }
        let Ow = this.fieldPositions.map((ww => new gw(ww.field, sw[ww.line] + ww.from, sw[ww.line] + ww.to)));
        return {
          text: xw,
          Fb: Ow
        }
      }
      static parse(ww) {
        let dw, xw = [],
          sw = [],
          Kw = [];
        for (let ow of ww.split(/\r\n?|\n/)) {
          for (; dw = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(ow);) {
            let ww = dw[1] ? +dw[1] : null,
              vw = dw[2] || dw[3] || "",
              Ow = -1,
              Ww = vw.replace(/\\[{}]/g, (ww => ww[1]));
            for (let dw = 0; dw < xw.length; dw++)(null != ww ? xw[dw].seq == ww : Ww && xw[dw].name == Ww) && (Ow = dw);
            if (Ow < 0) {
              let dw = 0;
              for (; dw < xw.length && (null == ww || null != xw[dw].seq && xw[dw].seq < ww);) dw++;
              xw.splice(dw, 0, {
                seq: ww,
                name: Ww
              }), Ow = dw;
              for (let ww of Kw) ww.field >= Ow && ww.field++
            }
            for (let xw of Kw)
              if (xw.line == sw.length && xw.from > dw.index) {
                let ww = dw[2] ? 3 + (dw[1] || "").length : 2;
                xw.from -= ww, xw.to -= ww
              } Kw.push(new Lw(Ow, sw.length, dw.index, dw.index + Ww.length)), ow = ow.slice(0, dw.index) + vw + ow.slice(dw.index + dw[0].length)
          }
          ow = ow.replace(/\\([{}])/g, ((ww, dw, xw) => {
            for (let ow of Kw) ow.line == sw.length && ow.from > xw && (ow.from--, ow.to--);
            return dw
          })), sw.push(ow)
        }
        return new wd(sw, Kw)
      }
    }
    let dd = Kw.d.widget({
        widget: new class extends Kw.n {
          toDOM() {
            let ww = document.createElement("span");
            return ww.className = "cm-snippetFieldPosition", ww
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      xd = Kw.d.mark({
        class: "cm-snippetField"
      });
    class sd {
      constructor(ww, dw) {
        this.Fb = ww, this.active = dw, this.deco = Kw.d.set(ww.map((ww => (ww.from == ww.to ? dd : xd).range(ww.from, ww.to))), !0)
      }
      map(ww) {
        let dw = [];
        for (let xw of this.Fb) {
          let sw = xw.map(ww);
          if (!sw) return null;
          dw.push(sw)
        }
        return new sd(dw, this.active)
      }
      selectionInsideField(ww) {
        return ww.Fb.every((ww => this.Fb.some((dw => dw.field == this.active && dw.from <= ww.from && dw.to >= ww.to))))
      }
    }
    const Kd = sw.B.define({
        map: (ww, dw) => ww && ww.map(dw)
      }),
      od = sw.B.define(),
      vd = sw.F.define({
        create: () => null,
        update(ww, dw) {
          for (let xw of dw.effects) {
            if (xw.is(Kd)) return xw.value;
            if (xw.is(od) && ww) return new sd(ww.Fb, xw.value)
          }
          return ww && dw.docChanged && (ww = ww.map(dw.changes)), ww && dw.selection && !ww.selectionInsideField(dw.selection) && (ww = null), ww
        },
        provide: ww => Kw.g.Nd.from(ww, (ww => ww ? ww.deco : Kw.d.none))
      });

    function Od(ww, dw) {
      return sw.k.create(ww.filter((ww => ww.field == dw)).map((ww => sw.k.range(ww.from, ww.to))))
    }

    function Wd(ww) {
      let dw = wd.parse(ww);
      return (ww, xw, Kw, ow) => {
        let {
          text: vw,
          Fb: Ow
        } = dw.instantiate(ww.state, Kw), {
          main: Ww
        } = ww.state.selection, Sw = {
          changes: {
            from: Kw,
            to: ow == Ww.from ? Ww.to : ow,
            insert: sw.H.of(vw)
          },
          scrollIntoView: !0,
          annotations: xw ? [mw.of(xw), sw.J.userEvent.of("input.complete")] : void 0
        };
        if (Ow.length && (Sw.selection = Od(Ow, 0)), Ow.some((ww => ww.field > 0))) {
          let dw = new sd(Ow, 0),
            xw = Sw.effects = [Kd.of(dw)];
          void 0 === ww.state.field(vd, !1) && xw.push(sw.B.appendConfig.of([vd, bd, Dd, Bw]))
        }
        ww.dispatch(ww.state.update(Sw))
      }
    }

    function Sd(ww) {
      return dw => {
        let {
          state: xw,
          dispatch: sw
        } = dw, Kw = xw.field(vd, !1);
        if (!Kw || ww < 0 && 0 == Kw.active) return !1;
        let ow = Kw.active + ww,
          vw = ww > 0 && !Kw.Fb.some((dw => dw.field == ow + ww));
        return sw(xw.update({
          selection: Od(Kw.Fb, ow),
          effects: Kd.of(vw ? null : new sd(Kw.Fb, ow)),
          scrollIntoView: !0
        })), !0
      }
    }
    const Cd = [{
        key: "Tab",
        run: Sd(1),
        shift: Sd(-1)
      }, {
        key: "Escape",
        run: ww => {
          let {
            state: dw,
            dispatch: xw
          } = ww;
          return !!dw.field(vd, !1) && (xw(dw.update({
            effects: Kd.of(null)
          })), !0)
        }
      }],
      Hd = sw.m.define({
        combine: ww => ww.length ? ww[0] : Cd
      }),
      bd = sw.r.highest(Kw.U.compute([Hd], (ww => ww.facet(Hd))));

    function md(ww, dw) {
      return {
        ...dw,
        apply: Wd(ww)
      }
    }
    const Dd = Kw.g.domEventHandlers({
      mousedown(ww, dw) {
        let xw, sw = dw.state.field(vd, !1);
        if (!sw || null == (xw = dw.posAtCoords({
            x: ww.clientX,
            y: ww.clientY
          }))) return !1;
        let Kw = sw.Fb.find((ww => ww.from <= xw && ww.to >= xw));
        return !(!Kw || Kw.field == sw.active) && (dw.dispatch({
          selection: Od(sw.Fb, Kw.field),
          effects: Kd.of(sw.Fb.some((ww => ww.field > Kw.field)) ? new sd(sw.Fb, Kw.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const Yd = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      td = sw.B.define({
        map(ww, dw) {
          let xw = dw.mapPos(ww, -1, sw.p.TrackAfter);
          return null == xw ? void 0 : xw
        }
      }),
      cd = new class extends sw.z {};
    cd.startSide = 1, cd.endSide = -1;
    const Md = sw.F.define({
      create: () => sw.x.empty,
      update(ww, dw) {
        if (ww = ww.map(dw.changes), dw.selection) {
          let xw = dw.state.doc.lineAt(dw.selection.main.head);
          ww = ww.update({
            filter: ww => ww >= xw.from && ww <= xw.to
          })
        }
        for (let xw of dw.effects) xw.is(td) && (ww = ww.update({
          add: [cd.range(xw.value, xw.value + 1)]
        }));
        return ww
      }
    });

    function nd() {
      return [yd, Md]
    }
    const Vd = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function Id(ww) {
      for (let dw = 0; dw < 16; dw += 2)
        if (Vd.charCodeAt(dw) == ww) return Vd.charAt(dw + 1);
      return (0, sw.Z)(ww < 128 ? ww : ww + 1)
    }

    function Nd(ww, dw) {
      return ww.languageDataAt("closeBrackets", dw)[0] || Yd
    }
    const Pd = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      yd = Kw.g.inputHandler.of(((ww, dw, xw, Kw) => {
        if ((Pd ? ww.composing : ww.compositionStarted) || ww.state.readOnly) return !1;
        let ow = ww.state.selection.main;
        if (Kw.length > 2 || 2 == Kw.length && 1 == (0, sw.O)((0, sw.K)(Kw, 0)) || dw != ow.from || xw != ow.to) return !1;
        let vw = function(ww, dw) {
          let xw = Nd(ww, ww.selection.main.head),
            Kw = xw.brackets || Yd.brackets;
          for (let ow of Kw) {
            let vw = Id((0, sw.K)(ow, 0));
            if (dw == ow) return vw == ow ? Ud(ww, ow, Kw.indexOf(ow + ow + ow) > -1, xw) : pd(ww, ow, vw, xw.before || Yd.before);
            if (dw == vw && fd(ww, ww.selection.main.from)) return Td(ww, ow, vw)
          }
          return null
        }(ww.state, Kw);
        return !!vw && (ww.dispatch(vw), !0)
      })),
      Ed = [{
        key: "Backspace",
        run: ww => {
          let {
            state: dw,
            dispatch: xw
          } = ww;
          if (dw.readOnly) return !1;
          let Kw = Nd(dw, dw.selection.main.head).brackets || Yd.brackets,
            ow = null,
            vw = dw.changeByRange((ww => {
              if (ww.empty) {
                let xw = function(ww, dw) {
                  let xw = ww.sliceString(dw - 2, dw);
                  return (0, sw.O)((0, sw.K)(xw, 0)) == xw.length ? xw : xw.slice(1)
                }(dw.doc, ww.head);
                for (let ow of Kw)
                  if (ow == xw && Jd(dw.doc, ww.head) == Id((0, sw.K)(ow, 0))) return {
                    changes: {
                      from: ww.head - ow.length,
                      to: ww.head + ow.length
                    },
                    range: sw.k.cursor(ww.head - ow.length)
                  }
              }
              return {
                range: ow = ww
              }
            }));
          return ow || xw(dw.update(vw, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !ow
        }
      }];

    function fd(ww, dw) {
      let xw = !1;
      return ww.field(Md).between(0, ww.doc.length, (ww => {
        ww == dw && (xw = !0)
      })), xw
    }

    function Jd(ww, dw) {
      let xw = ww.sliceString(dw, dw + 2);
      return xw.slice(0, (0, sw.O)((0, sw.K)(xw, 0)))
    }

    function pd(ww, dw, xw, Kw) {
      let ow = null,
        vw = ww.changeByRange((vw => {
          if (!vw.empty) return {
            changes: [{
              insert: dw,
              from: vw.from
            }, {
              insert: xw,
              from: vw.to
            }],
            effects: td.of(vw.to + dw.length),
            range: sw.k.range(vw.anchor + dw.length, vw.head + dw.length)
          };
          let Ow = Jd(ww.doc, vw.head);
          return !Ow || /\s/.test(Ow) || Kw.indexOf(Ow) > -1 ? {
            changes: {
              insert: dw + xw,
              from: vw.head
            },
            effects: td.of(vw.head + dw.length),
            range: sw.k.cursor(vw.head + dw.length)
          } : {
            range: ow = vw
          }
        }));
      return ow ? null : ww.update(vw, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Td(ww, dw, xw) {
      let Kw = null,
        ow = ww.changeByRange((dw => dw.empty && Jd(ww.doc, dw.head) == xw ? {
          changes: {
            from: dw.head,
            to: dw.head + xw.length,
            insert: xw
          },
          range: sw.k.cursor(dw.head + xw.length)
        } : Kw = {
          range: dw
        }));
      return Kw ? null : ww.update(ow, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Ud(ww, dw, xw, Kw) {
      let vw = Kw.stringPrefixes || Yd.stringPrefixes,
        Ow = null,
        Ww = ww.changeByRange((Kw => {
          if (!Kw.empty) return {
            changes: [{
              insert: dw,
              from: Kw.from
            }, {
              insert: dw,
              from: Kw.to
            }],
            effects: td.of(Kw.to + dw.length),
            range: sw.k.range(Kw.anchor + dw.length, Kw.head + dw.length)
          };
          let Ww, Sw = Kw.head,
            Cw = Jd(ww.doc, Sw);
          if (Cw == dw) {
            if (Ad(ww, Sw)) return {
              changes: {
                insert: dw + dw,
                from: Sw
              },
              effects: td.of(Sw + dw.length),
              range: sw.k.cursor(Sw + dw.length)
            };
            if (fd(ww, Sw)) {
              let Kw = xw && ww.sliceDoc(Sw, Sw + 3 * dw.length) == dw + dw + dw ? dw + dw + dw : dw;
              return {
                changes: {
                  from: Sw,
                  to: Sw + Kw.length,
                  insert: Kw
                },
                range: sw.k.cursor(Sw + Kw.length)
              }
            }
          } else {
            if (xw && ww.sliceDoc(Sw - 2 * dw.length, Sw) == dw + dw && (Ww = jd(ww, Sw - 2 * dw.length, vw)) > -1 && Ad(ww, Ww)) return {
              changes: {
                insert: dw + dw + dw + dw,
                from: Sw
              },
              effects: td.of(Sw + dw.length),
              range: sw.k.cursor(Sw + dw.length)
            };
            if (ww.charCategorizer(Sw)(Cw) != sw.i.Word && jd(ww, Sw, vw) > -1 && ! function(ww, dw, xw, sw) {
                let Kw = (0, ow.kb)(ww).resolveInner(dw, -1),
                  vw = sw.reduce(((ww, dw) => Math.max(ww, dw.length)), 0);
                for (let ow = 0; ow < 5; ow++) {
                  let ow = ww.sliceDoc(Kw.from, Math.min(Kw.to, Kw.from + xw.length + vw)),
                    Ow = ow.indexOf(xw);
                  if (!Ow || Ow > -1 && sw.indexOf(ow.slice(0, Ow)) > -1) {
                    let dw = Kw.firstChild;
                    for (; dw && dw.from == Kw.from && dw.to - dw.from > xw.length + Ow;) {
                      if (ww.sliceDoc(dw.to - xw.length, dw.to) == xw) return !1;
                      dw = dw.firstChild
                    }
                    return !0
                  }
                  let Ww = Kw.to == dw && Kw.parent;
                  if (!Ww) break;
                  Kw = Ww
                }
                return !1
              }(ww, Sw, dw, vw)) return {
              changes: {
                insert: dw + dw,
                from: Sw
              },
              effects: td.of(Sw + dw.length),
              range: sw.k.cursor(Sw + dw.length)
            }
          }
          return {
            range: Ow = Kw
          }
        }));
      return Ow ? null : ww.update(Ww, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Ad(ww, dw) {
      let xw = (0, ow.kb)(ww).resolveInner(dw + 1);
      return xw.parent && xw.from == dw
    }

    function jd(ww, dw, xw) {
      let Kw = ww.charCategorizer(dw);
      if (Kw(ww.sliceDoc(dw - 1, dw)) != sw.i.Word) return dw;
      for (let ow of xw) {
        let xw = dw - ow.length;
        if (ww.sliceDoc(xw, dw) == ow && Kw(ww.sliceDoc(xw - 1, xw)) != sw.i.Word) return xw
      }
      return -1
    }

    function hd() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Xw, kw, Nw.of(ww), Fw, ud, Bw]
    }
    const qd = [{
        key: "Ctrl-Space",
        run: ew
      }, {
        mac: "Alt-`",
        run: ew
      }, {
        mac: "Alt-i",
        run: ew
      }, {
        key: "Escape",
        run: ww => {
          let dw = ww.state.field(kw, !1);
          return !(!dw || !dw.active.some((ww => 0 != ww.state))) && (ww.dispatch({
            effects: nw.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: zw(!0)
      }, {
        key: "ArrowUp",
        run: zw(!1)
      }, {
        key: "PageDown",
        run: zw(!0, "page")
      }, {
        key: "PageUp",
        run: zw(!1, "page")
      }, {
        key: "Enter",
        run: ww => {
          let dw = ww.state.field(kw, !1);
          return !(ww.state.readOnly || !dw || !dw.open || dw.open.selected < 0 || dw.open.disabled || Date.now() - dw.open.timestamp < ww.state.facet(Nw).interactionDelay) && Qw(ww, dw.open.options[dw.open.selected])
        }
      }],
      ud = sw.r.highest(Kw.U.computeN([Nw], (ww => ww.facet(Nw).defaultKeymap ? [qd] : [])))
  },
  55290: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Sw,
      g: () => bw,
      h: () => Cw,
      k: () => Hw
    });
    var sw = xw(55133);
    class Kw {
      constructor(ww, dw, xw, sw) {
        this.origin = ww, this.changes = dw, this.effects = xw, this.clientID = sw
      }
    }
    class ow {
      constructor(ww, dw) {
        this.version = ww, this.unconfirmed = dw
      }
    }
    const vw = sw.m.define({
        combine(ww) {
          let dw = (0, sw.Q)(ww, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: ww => ww
          });
          return null == dw.clientID && (dw.clientID = ww.length && ww[0].generatedID || ""), dw
        }
      }),
      Ow = sw.d.define(),
      Ww = sw.F.define({
        create: ww => new ow(ww.facet(vw).startVersion, []),
        update(ww, dw) {
          let xw = dw.annotation(Ow);
          if (xw) return xw;
          let {
            sharedEffects: sw,
            clientID: Ww
          } = dw.startState.facet(vw), Sw = sw(dw);
          return Sw.length || !dw.changes.empty ? new ow(ww.version, ww.unconfirmed.concat(new Kw(dw, dw.changes, Sw, Ww))) : ww
        }
      });

    function Sw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Ww, vw.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, ww))]
    }

    function Cw(ww, dw) {
      let {
        version: xw,
        unconfirmed: Sw
      } = ww.field(Ww), {
        clientID: Cw
      } = ww.facet(vw);
      xw += dw.length;
      let Hw = [],
        bw = null,
        mw = 0;
      for (let Kw of dw) {
        let ww = mw < Sw.length ? Sw[mw] : null;
        ww && ww.clientID == Kw.clientID ? (bw && (bw = bw.map(ww.changes, !0)), Hw = sw.B.mapEffects(Hw, Kw.changes), mw++) : (Hw = sw.B.mapEffects(Hw, Kw.changes), Kw.effects && (Hw = Hw.concat(Kw.effects)), bw = bw ? bw.compose(Kw.changes) : Kw.changes)
      }
      if (mw && (Sw = Sw.slice(mw)), Sw.length && (bw && (Sw = Sw.map((ww => {
          let dw = ww.changes.map(bw);
          return bw = bw.map(ww.changes, !0), new Kw(ww.origin, dw, sw.B.mapEffects(ww.effects, bw), Cw)
        }))), Hw.length)) {
        let ww = Sw.reduce(((ww, dw) => ww.compose(dw.changes)), sw.ChangeSet.empty(Sw[0].changes.length));
        Hw = sw.B.mapEffects(Hw, ww)
      }
      return bw ? ww.update({
        changes: bw,
        effects: Hw,
        annotations: [sw.J.addToHistory.of(!1), sw.J.remote.of(!0), Ow.of(new ow(xw, Sw))],
        filter: !1
      }) : ww.update({
        annotations: [Ow.of(new ow(xw, Sw))]
      })
    }

    function Hw(ww) {
      return ww.field(Ww).unconfirmed
    }

    function bw(ww) {
      return ww.field(Ww).version
    }
  },
  55164: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => td
    });
    var sw = xw(55157);
    class Kw {
      constructor(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww) {
        let Sw = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Cw = arguments.length > 10 ? arguments[10] : void 0;
        this.p = ww, this.stack = dw, this.state = xw, this.reducePos = sw, this.pos = Kw, this.score = ow, this.buffer = vw, this.bufferBase = Ow, this.curContext = Ww, this.lookAhead = Sw, this.parent = Cw
      }
      toString() {
        return `[${this.stack.filter(((ww,dw)=>dw%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          sw = ww.parser.context;
        return new Kw(ww, [], dw, xw, xw, 0, [], 0, sw ? new ow(sw, sw.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(ww, dw) {
        this.stack.push(this.state, dw, this.bufferBase + this.buffer.length), this.state = ww
      }
      reduce(ww) {
        var dw;
        let xw = ww >> 19,
          sw = 65535 & ww,
          {
            parser: Kw
          } = this.p,
          ow = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          vw = Kw.dynamicPrecedence(sw);
        if (vw && (this.score += vw), 0 == xw) return this.pushState(Kw.getGoto(this.state, sw, !0), this.reducePos), sw < Kw.minRepeatTerm && this.storeNode(sw, this.reducePos, this.reducePos, ow ? 8 : 4, !0), void this.reduceContext(sw, this.reducePos);
        let Ow = this.stack.length - 3 * (xw - 1) - (262144 & ww ? 6 : 0),
          Ww = Ow ? this.stack[Ow - 2] : this.p.Fb[0].from,
          Sw = this.reducePos - Ww;
        Sw >= 2e3 && !(null === (dw = this.p.parser.nodeSet.types[sw]) || void 0 === dw ? void 0 : dw.isAnonymous) && (Ww == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = Sw) : this.p.lastBigReductionSize < Sw && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = Ww, this.p.lastBigReductionSize = Sw));
        let Cw = Ow ? this.stack[Ow - 1] : 0,
          Hw = this.bufferBase + this.buffer.length - Cw;
        if (sw < Kw.minRepeatTerm || 131072 & ww) {
          let ww = Kw.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(sw, Ww, ww, Hw + 4, !0)
        }
        if (262144 & ww) this.state = this.stack[Ow];
        else {
          let ww = this.stack[Ow - 3];
          this.state = Kw.getGoto(ww, sw, !0)
        }
        for (; this.stack.length > Ow;) this.stack.pop();
        this.reduceContext(sw, Ww)
      }
      storeNode(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          Kw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == ww && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let ww = this,
            sw = this.buffer.length;
          if (0 == sw && ww.parent && (sw = ww.bufferBase - ww.parent.bufferBase, ww = ww.parent), sw > 0 && 0 == ww.buffer[sw - 4] && ww.buffer[sw - 1] > -1) {
            if (dw == xw) return;
            if (ww.buffer[sw - 2] >= dw) return void(ww.buffer[sw - 2] = xw)
          }
        }
        if (Kw && this.pos != xw) {
          let Kw = this.buffer.length;
          if (Kw > 0 && (0 != this.buffer[Kw - 4] || this.buffer[Kw - 1] < 0)) {
            let ww = !1;
            for (let dw = Kw; dw > 0 && this.buffer[dw - 2] > xw; dw -= 4)
              if (this.buffer[dw - 1] >= 0) {
                ww = !0;
                break
              } if (ww)
              for (; Kw > 0 && this.buffer[Kw - 2] > xw;) this.buffer[Kw] = this.buffer[Kw - 4], this.buffer[Kw + 1] = this.buffer[Kw - 3], this.buffer[Kw + 2] = this.buffer[Kw - 2], this.buffer[Kw + 3] = this.buffer[Kw - 1], Kw -= 4, sw > 4 && (sw -= 4)
          }
          this.buffer[Kw] = ww, this.buffer[Kw + 1] = dw, this.buffer[Kw + 2] = xw, this.buffer[Kw + 3] = sw
        } else this.buffer.push(ww, dw, xw, sw)
      }
      shift(ww, dw, xw, sw) {
        if (131072 & ww) this.pushState(65535 & ww, this.pos);
        else if (0 == (262144 & ww)) {
          let Kw = ww,
            {
              parser: ow
            } = this.p;
          this.pos = sw;
          let vw = ow.stateFlag(Kw, 1);
          !vw && (sw > xw || dw <= ow.maxNode) && (this.reducePos = sw), this.pushState(Kw, vw ? xw : Math.min(xw, this.reducePos)), this.shiftContext(dw, xw), dw <= ow.maxNode && this.buffer.push(dw, xw, sw, 4)
        } else this.pos = sw, this.shiftContext(dw, xw), dw <= this.p.parser.maxNode && this.buffer.push(dw, xw, sw, 4)
      }
      apply(ww, dw, xw, sw) {
        65536 & ww ? this.reduce(ww) : this.shift(ww, dw, xw, sw)
      }
      useNode(ww, dw) {
        let xw = this.p.reused.length - 1;
        (xw < 0 || this.p.reused[xw] != ww) && (this.p.reused.push(ww), xw++);
        let sw = this.pos;
        this.reducePos = this.pos = sw + ww.length, this.pushState(dw, sw), this.buffer.push(xw, sw, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, ww, this, this.p.stream.reset(this.pos - ww.length)))
      }
      split() {
        let ww = this,
          dw = ww.buffer.length;
        for (; dw > 0 && ww.buffer[dw - 2] > ww.reducePos;) dw -= 4;
        let xw = ww.buffer.slice(dw),
          sw = ww.bufferBase + dw;
        for (; ww && sw == ww.bufferBase;) ww = ww.parent;
        return new Kw(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, xw, sw, this.curContext, this.lookAhead, ww)
      }
      recoverByDelete(ww, dw) {
        let xw = ww <= this.p.parser.maxNode;
        xw && this.storeNode(ww, this.pos, dw, 4), this.storeNode(0, this.pos, dw, xw ? 8 : 4), this.pos = this.reducePos = dw, this.score -= 190
      }
      canShift(ww) {
        for (let dw = new vw(this);;) {
          let xw = this.p.parser.stateSlot(dw.state, 4) || this.p.parser.hasAction(dw.state, ww);
          if (0 == xw) return !1;
          if (0 == (65536 & xw)) return !0;
          dw.reduce(xw)
        }
      }
      recoverByInsert(ww) {
        if (this.stack.length >= 300) return [];
        let dw = this.p.parser.nextStates(this.state);
        if (dw.length > 8 || this.stack.length >= 120) {
          let xw = [];
          for (let sw, Kw = 0; Kw < dw.length; Kw += 2)(sw = dw[Kw + 1]) != this.state && this.p.parser.hasAction(sw, ww) && xw.push(dw[Kw], sw);
          if (this.stack.length < 120)
            for (let ww = 0; xw.length < 8 && ww < dw.length; ww += 2) {
              let sw = dw[ww + 1];
              xw.some(((ww, dw) => 1 & dw && ww == sw)) || xw.push(dw[ww], sw)
            }
          dw = xw
        }
        let xw = [];
        for (let sw = 0; sw < dw.length && xw.length < 4; sw += 2) {
          let ww = dw[sw + 1];
          if (ww == this.state) continue;
          let Kw = this.split();
          Kw.pushState(ww, this.pos), Kw.storeNode(0, Kw.pos, Kw.pos, 4, !0), Kw.shiftContext(dw[sw], this.pos), Kw.reducePos = this.pos, Kw.score -= 200, xw.push(Kw)
        }
        return xw
      }
      forceReduce() {
        let {
          parser: ww
        } = this.p, dw = ww.stateSlot(this.state, 5);
        if (0 == (65536 & dw)) return !1;
        if (!ww.validAction(this.state, dw)) {
          let xw = dw >> 19,
            sw = 65535 & dw,
            Kw = this.stack.length - 3 * xw;
          if (Kw < 0 || ww.getGoto(this.stack[Kw], sw, !1) < 0) {
            let ww = this.findForcedReduction();
            if (null == ww) return !1;
            dw = ww
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(dw), !0
      }
      findForcedReduction() {
        let {
          parser: ww
        } = this.p, dw = [], xw = (sw, Kw) => {
          if (!dw.includes(sw)) return dw.push(sw), ww.allActions(sw, (dw => {
            if (393216 & dw);
            else if (65536 & dw) {
              let xw = (dw >> 19) - Kw;
              if (xw > 1) {
                let sw = 65535 & dw,
                  Kw = this.stack.length - 3 * xw;
                if (Kw >= 0 && ww.getGoto(this.stack[Kw], sw, !1) >= 0) return xw << 19 | 65536 | sw
              }
            } else {
              let ww = xw(dw, Kw + 1);
              if (null != ww) return ww
            }
          }))
        };
        return xw(this.state, 0)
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
          parser: ww
        } = this.p;
        return 65535 == ww.data[ww.stateSlot(this.state, 1)] && !ww.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(ww) {
        if (this.state != ww.state || this.stack.length != ww.stack.length) return !1;
        for (let dw = 0; dw < this.stack.length; dw += 3)
          if (this.stack[dw] != ww.stack[dw]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(ww) {
        return this.p.parser.dialect.flags[ww]
      }
      shiftContext(ww, dw) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, ww, this, this.p.stream.reset(dw)))
      }
      reduceContext(ww, dw) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, ww, this, this.p.stream.reset(dw)))
      }
      emitContext() {
        let ww = this.buffer.length - 1;
        (ww < 0 || -3 != this.buffer[ww]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let ww = this.buffer.length - 1;
        (ww < 0 || -4 != this.buffer[ww]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(ww) {
        if (ww != this.curContext.context) {
          let dw = new ow(this.curContext.tracker, ww);
          dw.hash != this.curContext.hash && this.emitContext(), this.curContext = dw
        }
      }
      setLookAhead(ww) {
        return !(ww <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = ww, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class ow {
      constructor(ww, dw) {
        this.tracker = ww, this.context = dw, this.hash = ww.strict ? ww.hash(dw) : 0
      }
    }
    class vw {
      constructor(ww) {
        this.start = ww, this.state = ww.state, this.stack = ww.stack, this.base = this.stack.length
      }
      reduce(ww) {
        let dw = 65535 & ww,
          xw = ww >> 19;
        0 == xw ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (xw - 1);
        let sw = this.start.p.parser.getGoto(this.stack[this.base - 3], dw, !0);
        this.state = sw
      }
    }
    class Ow {
      constructor(ww, dw, xw) {
        this.stack = ww, this.pos = dw, this.index = xw, this.buffer = ww.buffer, 0 == this.index && this.maybeNext()
      }
      static create(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww.bufferBase + ww.buffer.length;
        return new Ow(ww, dw, dw - ww.bufferBase)
      }
      maybeNext() {
        let ww = this.stack.parent;
        null != ww && (this.index = this.stack.bufferBase - ww.bufferBase, this.stack = ww, this.buffer = ww.buffer)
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
        return new Ow(this.stack, this.pos, this.index)
      }
    }

    function Ww(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof ww) return ww;
      let xw = null;
      for (let sw = 0, Kw = 0; sw < ww.length;) {
        let ow = 0;
        for (;;) {
          let dw = ww.charCodeAt(sw++),
            xw = !1;
          if (126 == dw) {
            ow = 65535;
            break
          }
          dw >= 92 && dw--, dw >= 34 && dw--;
          let Kw = dw - 32;
          if (Kw >= 46 && (Kw -= 46, xw = !0), ow += Kw, xw) break;
          ow *= 46
        }
        xw ? xw[Kw++] = ow : xw = new dw(ow)
      }
      return xw
    }
    class Sw {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const Cw = new Sw;
    class Hw {
      constructor(ww, dw) {
        this.input = ww, this.Fb = dw, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Cw, this.rangeIndex = 0, this.pos = this.chunkPos = dw[0].from, this.range = dw[0], this.end = dw[dw.length - 1].to, this.readNext()
      }
      resolveOffset(ww, dw) {
        let xw = this.range,
          sw = this.rangeIndex,
          Kw = this.pos + ww;
        for (; Kw < xw.from;) {
          if (!sw) return null;
          let ww = this.Fb[--sw];
          Kw -= xw.from - ww.to, xw = ww
        }
        for (; dw < 0 ? Kw > xw.to : Kw >= xw.to;) {
          if (sw == this.Fb.length - 1) return null;
          let ww = this.Fb[++sw];
          Kw += ww.from - xw.to, xw = ww
        }
        return Kw
      }
      clipPos(ww) {
        if (ww >= this.range.from && ww < this.range.to) return ww;
        for (let dw of this.Fb)
          if (dw.to > ww) return Math.max(ww, dw.from);
        return this.end
      }
      peek(ww) {
        let dw, xw, sw = this.chunkOff + ww;
        if (sw >= 0 && sw < this.chunk.length) dw = this.pos + ww, xw = this.chunk.charCodeAt(sw);
        else {
          let sw = this.resolveOffset(ww, 1);
          if (null == sw) return -1;
          if (dw = sw, dw >= this.chunk2Pos && dw < this.chunk2Pos + this.chunk2.length) xw = this.chunk2.charCodeAt(dw - this.chunk2Pos);
          else {
            let ww = this.rangeIndex,
              sw = this.range;
            for (; sw.to <= dw;) sw = this.Fb[++ww];
            this.chunk2 = this.input.chunk(this.chunk2Pos = dw), dw + this.chunk2.length > sw.to && (this.chunk2 = this.chunk2.slice(0, sw.to - dw)), xw = this.chunk2.charCodeAt(0)
          }
        }
        return dw >= this.token.lookAhead && (this.token.lookAhead = dw + 1), xw
      }
      acceptToken(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xw = dw ? this.resolveOffset(dw, -1) : this.pos;
        if (null == xw || xw < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = ww, this.token.end = xw
      }
      acceptTokenTo(ww, dw) {
        this.token.value = ww, this.token.end = dw
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: ww,
            chunkPos: dw
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = ww, this.chunk2Pos = dw, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let ww = this.input.chunk(this.pos),
            dw = this.pos + ww.length;
          this.chunk = dw > this.range.to ? ww.slice(0, this.range.to - this.pos) : ww, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += ww; this.pos + ww >= this.range.to;) {
          if (this.rangeIndex == this.Fb.length - 1) return this.setDone();
          ww -= this.range.to - this.pos, this.range = this.Fb[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += ww, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.Fb[this.rangeIndex = this.Fb.length - 1], this.chunk = "", this.next = -1
      }
      reset(ww, dw) {
        if (dw ? (this.token = dw, dw.start = ww, dw.lookAhead = ww + 1, dw.value = dw.extended = -1) : this.token = Cw, this.pos != ww) {
          if (this.pos = ww, ww == this.end) return this.setDone(), this;
          for (; ww < this.range.from;) this.range = this.Fb[--this.rangeIndex];
          for (; ww >= this.range.to;) this.range = this.Fb[++this.rangeIndex];
          ww >= this.chunkPos && ww < this.chunkPos + this.chunk.length ? this.chunkOff = ww - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(ww, dw) {
        if (ww >= this.chunkPos && dw <= this.chunkPos + this.chunk.length) return this.chunk.slice(ww - this.chunkPos, dw - this.chunkPos);
        if (ww >= this.chunk2Pos && dw <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(ww - this.chunk2Pos, dw - this.chunk2Pos);
        if (ww >= this.range.from && dw <= this.range.to) return this.input.read(ww, dw);
        let xw = "";
        for (let sw of this.Fb) {
          if (sw.from >= dw) break;
          sw.to > ww && (xw += this.input.read(Math.max(sw.from, ww), Math.min(sw.to, dw)))
        }
        return xw
      }
    }
    class bw {
      constructor(ww, dw) {
        this.data = ww, this.id = dw
      }
      token(ww, dw) {
        let {
          parser: xw
        } = dw.p;
        Yw(this.data, ww, dw, this.id, xw.data, xw.tokenPrecTable)
      }
    }
    bw.prototype.contextual = bw.prototype.fallback = bw.prototype.extend = !1;
    class mw {
      constructor(ww, dw, xw) {
        this.precTable = dw, this.elseToken = xw, this.data = "string" == typeof ww ? Ww(ww) : ww
      }
      token(ww, dw) {
        let xw = ww.pos,
          sw = 0;
        for (;;) {
          let xw = ww.next < 0,
            Kw = ww.resolveOffset(1, 1);
          if (Yw(this.data, ww, dw, 0, this.data, this.precTable), ww.token.value > -1) break;
          if (null == this.elseToken) return;
          if (xw || sw++, null == Kw) break;
          ww.reset(Kw, ww.token)
        }
        sw && (ww.reset(xw, ww.token), ww.acceptToken(this.elseToken, sw))
      }
    }
    mw.prototype.contextual = bw.prototype.fallback = bw.prototype.extend = !1;
    class Dw {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = ww, this.contextual = !!dw.contextual, this.fallback = !!dw.fallback, this.extend = !!dw.extend
      }
    }

    function Yw(ww, dw, xw, sw, Kw, ow) {
      let vw = 0,
        Ow = 1 << sw,
        {
          dialect: Ww
        } = xw.p.parser;
      ww: for (; 0 != (Ow & ww[vw]);) {
        let xw = ww[vw + 1];
        for (let Hw = vw + 3; Hw < xw; Hw += 2)
          if ((ww[Hw + 1] & Ow) > 0) {
            let xw = ww[Hw];
            if (Ww.allows(xw) && (-1 == dw.token.value || dw.token.value == xw || Mw(xw, dw.token.value, Kw, ow))) {
              dw.acceptToken(xw);
              break
            }
          } let sw = dw.next,
          Sw = 0,
          Cw = ww[vw + 2];
        if (!(dw.next < 0 && Cw > Sw && 65535 == ww[xw + 3 * Cw - 3])) {
          for (; Sw < Cw;) {
            let Kw = Sw + Cw >> 1,
              ow = xw + Kw + (Kw << 1),
              Ow = ww[ow],
              Ww = ww[ow + 1] || 65536;
            if (sw < Ow) Cw = Kw;
            else {
              if (!(sw >= Ww)) {
                vw = ww[ow + 2], dw.advance();
                continue ww
              }
              Sw = Kw + 1
            }
          }
          break
        }
        vw = ww[xw + 3 * Cw - 1]
      }
    }

    function tw(ww, dw, xw) {
      for (let sw, Kw = dw; 65535 != (sw = ww[Kw]); Kw++)
        if (sw == xw) return Kw - dw;
      return -1
    }

    function Mw(ww, dw, xw, sw) {
      let Kw = tw(xw, sw, dw);
      return Kw < 0 || tw(xw, sw, ww) < Kw
    }
    const nw = "undefined" != typeof process && {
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
    let Vw = null;

    function Iw(ww, dw, xw) {
      let Kw = ww.cursor(sw.d.IncludeAnonymous);
      for (Kw.moveTo(dw);;)
        if (!(xw < 0 ? Kw.childBefore(dw) : Kw.childAfter(dw)))
          for (;;) {
            if ((xw < 0 ? Kw.to < dw : Kw.from > dw) && !Kw.type.isError) return xw < 0 ? Math.max(0, Math.min(Kw.to - 1, dw - 25)) : Math.min(ww.length, Math.max(Kw.from + 1, dw + 25));
            if (xw < 0 ? Kw.prevSibling() : Kw.nextSibling()) break;
            if (!Kw.parent()) return xw < 0 ? 0 : ww.length
          }
    }
    class Nw {
      constructor(ww, dw) {
        this.fragments = ww, this.nodeSet = dw, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let ww = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (ww) {
          for (this.safeFrom = ww.openStart ? Iw(ww.tree, ww.from + ww.offset, 1) - ww.offset : ww.from, this.safeTo = ww.openEnd ? Iw(ww.tree, ww.to + ww.offset, -1) - ww.offset : ww.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(ww.tree), this.start.push(-ww.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(ww) {
        if (ww < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= ww;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let dw = this.trees.length - 1;
          if (dw < 0) return this.nextFragment(), null;
          let xw = this.trees[dw],
            Kw = this.index[dw];
          if (Kw == xw.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let ow = xw.children[Kw],
            vw = this.start[dw] + xw.positions[Kw];
          if (vw > ww) return this.nextStart = vw, null;
          if (ow instanceof sw.r) {
            if (vw == ww) {
              if (vw < this.safeFrom) return null;
              let ww = vw + ow.length;
              if (ww <= this.safeTo) {
                let dw = ow.prop(sw.g.lookAhead);
                if (!dw || ww + dw < this.fragment.to) return ow
              }
            }
            this.index[dw]++, vw + ow.length >= Math.max(this.safeFrom, ww) && (this.trees.push(ow), this.start.push(vw), this.index.push(0))
          } else this.index[dw]++, this.nextStart = vw + ow.length
        }
      }
    }
    class Pw {
      constructor(ww, dw) {
        this.stream = dw, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = ww.tokenizers.map((ww => new Sw))
      }
      getActions(ww) {
        let dw = 0,
          xw = null,
          {
            parser: sw
          } = ww.p,
          {
            tokenizers: Kw
          } = sw,
          ow = sw.stateSlot(ww.state, 3),
          vw = ww.curContext ? ww.curContext.hash : 0,
          Ow = 0;
        for (let Ww = 0; Ww < Kw.length; Ww++) {
          if (0 == (1 << Ww & ow)) continue;
          let sw = Kw[Ww],
            Sw = this.tokens[Ww];
          if ((!xw || sw.fallback) && ((sw.contextual || Sw.start != ww.pos || Sw.mask != ow || Sw.context != vw) && (this.updateCachedToken(Sw, sw, ww), Sw.mask = ow, Sw.context = vw), Sw.lookAhead > Sw.end + 25 && (Ow = Math.max(Sw.lookAhead, Ow)), 0 != Sw.value)) {
            let Kw = dw;
            if (Sw.extended > -1 && (dw = this.addActions(ww, Sw.extended, Sw.end, dw)), dw = this.addActions(ww, Sw.value, Sw.end, dw), !sw.extend && (xw = Sw, dw > Kw)) break
          }
        }
        for (; this.actions.length > dw;) this.actions.pop();
        return Ow && ww.setLookAhead(Ow), xw || ww.pos != this.stream.end || (xw = new Sw, xw.value = ww.p.parser.eofTerm, xw.start = xw.end = ww.pos, dw = this.addActions(ww, xw.value, xw.end, dw)), this.mainToken = xw, this.actions
      }
      getMainToken(ww) {
        if (this.mainToken) return this.mainToken;
        let dw = new Sw,
          {
            pos: xw,
            p: sw
          } = ww;
        return dw.start = xw, dw.end = Math.min(xw + 1, sw.stream.end), dw.value = xw == sw.stream.end ? sw.parser.eofTerm : 0, dw
      }
      updateCachedToken(ww, dw, xw) {
        let sw = this.stream.clipPos(xw.pos);
        if (dw.token(this.stream.reset(sw, ww), xw), ww.value > -1) {
          let {
            parser: dw
          } = xw.p;
          for (let sw = 0; sw < dw.specialized.length; sw++)
            if (dw.specialized[sw] == ww.value) {
              let Kw = dw.specializers[sw](this.stream.read(ww.start, ww.end), xw);
              if (Kw >= 0 && xw.p.parser.dialect.allows(Kw >> 1)) {
                0 == (1 & Kw) ? ww.value = Kw >> 1 : ww.extended = Kw >> 1;
                break
              }
            }
        } else ww.value = 0, ww.end = this.stream.clipPos(sw + 1)
      }
      putAction(ww, dw, xw, sw) {
        for (let Kw = 0; Kw < sw; Kw += 3)
          if (this.actions[Kw] == ww) return sw;
        return this.actions[sw++] = ww, this.actions[sw++] = dw, this.actions[sw++] = xw, sw
      }
      addActions(ww, dw, xw, sw) {
        let {
          state: Kw
        } = ww, {
          parser: ow
        } = ww.p, {
          data: vw
        } = ow;
        for (let Ow = 0; Ow < 2; Ow++)
          for (let ww = ow.stateSlot(Kw, Ow ? 2 : 1);; ww += 3) {
            if (65535 == vw[ww]) {
              if (1 != vw[ww + 1]) {
                0 == sw && 2 == vw[ww + 1] && (sw = this.putAction(Tw(vw, ww + 2), dw, xw, sw));
                break
              }
              ww = Tw(vw, ww + 2)
            }
            vw[ww] == dw && (sw = this.putAction(Tw(vw, ww + 1), dw, xw, sw))
          }
        return sw
      }
    }
    class yw {
      constructor(ww, dw, xw, sw) {
        this.parser = ww, this.input = dw, this.Fb = sw, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new Hw(dw, sw), this.tokens = new Pw(ww, this.stream), this.topTerm = ww.top[1];
        let {
          from: ow
        } = sw[0];
        this.stacks = [Kw.start(this, ww.top[0], ow)], this.fragments = xw.length && this.stream.end - ow > 4 * ww.bufferLength ? new Nw(xw, ww.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let ww, dw, xw = this.stacks,
          sw = this.minStackPos,
          Kw = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == xw.length) {
          let [ww] = xw;
          for (; ww.forceReduce() && ww.stack.length && ww.stack[ww.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let ow = 0; ow < xw.length; ow++) {
          let vw = xw[ow];
          for (;;) {
            if (this.tokens.mainToken = null, vw.pos > sw) Kw.push(vw);
            else {
              if (this.advanceStack(vw, Kw, xw)) continue;
              {
                ww || (ww = [], dw = []), ww.push(vw);
                let xw = this.tokens.getMainToken(vw);
                dw.push(xw.value, xw.end)
              }
            }
            break
          }
        }
        if (!Kw.length) {
          let dw = ww && function(ww) {
            let dw = null;
            for (let xw of ww) {
              let ww = xw.p.stoppedAt;
              (xw.pos == xw.p.stream.end || null != ww && xw.pos > ww) && xw.p.parser.stateFlag(xw.state, 2) && (!dw || dw.score < xw.score) && (dw = xw)
            }
            return dw
          }(ww);
          if (dw) return nw && console.log("Finish with " + this.stackID(dw)), this.stackToTree(dw);
          if (this.parser.strict) throw nw && ww && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + sw);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && ww) {
          let xw = null != this.stoppedAt && ww[0].pos > this.stoppedAt ? ww[0] : this.runRecovery(ww, dw, Kw);
          if (xw) return nw && console.log("Force-finish " + this.stackID(xw)), this.stackToTree(xw.forceAll())
        }
        if (this.recovering) {
          let ww = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (Kw.length > ww)
            for (Kw.sort(((ww, dw) => dw.score - ww.score)); Kw.length > ww;) Kw.pop();
          Kw.some((ww => ww.reducePos > sw)) && this.recovering--
        } else if (Kw.length > 1) {
          ww: for (let ww = 0; ww < Kw.length - 1; ww++) {
            let dw = Kw[ww];
            for (let xw = ww + 1; xw < Kw.length; xw++) {
              let sw = Kw[xw];
              if (dw.sameState(sw) || dw.buffer.length > 500 && sw.buffer.length > 500) {
                if (!((dw.score - sw.score || dw.buffer.length - sw.buffer.length) > 0)) {
                  Kw.splice(ww--, 1);
                  continue ww
                }
                Kw.splice(xw--, 1)
              }
            }
          }
          Kw.length > 12 && (Kw.sort(((ww, dw) => dw.score - ww.score)), Kw.splice(12, Kw.length - 12))
        }
        this.minStackPos = Kw[0].pos;
        for (let ow = 1; ow < Kw.length; ow++) Kw[ow].pos < this.minStackPos && (this.minStackPos = Kw[ow].pos);
        return null
      }
      stopAt(ww) {
        if (null != this.stoppedAt && this.stoppedAt < ww) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = ww
      }
      advanceStack(ww, dw, xw) {
        let Kw = ww.pos,
          {
            parser: ow
          } = this,
          vw = nw ? this.stackID(ww) + " -> " : "";
        if (null != this.stoppedAt && Kw > this.stoppedAt) return ww.forceReduce() ? ww : null;
        if (this.fragments) {
          let dw = ww.curContext && ww.curContext.tracker.strict,
            xw = dw ? ww.curContext.hash : 0;
          for (let Ow = this.fragments.nodeAt(Kw); Ow;) {
            let Kw = this.parser.nodeSet.types[Ow.type.id] == Ow.type ? ow.getGoto(ww.state, Ow.type.id) : -1;
            if (Kw > -1 && Ow.length && (!dw || (Ow.prop(sw.g.contextHash) || 0) == xw)) return ww.useNode(Ow, Kw), nw && console.log(vw + this.stackID(ww) + ` (via reuse of ${ow.getName(Ow.type.id)})`), !0;
            if (!(Ow instanceof sw.r) || 0 == Ow.children.length || Ow.positions[0] > 0) break;
            let Ww = Ow.children[0];
            if (!(Ww instanceof sw.r && 0 == Ow.positions[0])) break;
            Ow = Ww
          }
        }
        let Ow = ow.stateSlot(ww.state, 4);
        if (Ow > 0) return ww.reduce(Ow), nw && console.log(vw + this.stackID(ww) + ` (via always-reduce ${ow.getName(65535&Ow)})`), !0;
        if (ww.stack.length >= 8400)
          for (; ww.stack.length > 6e3 && ww.forceReduce(););
        let Ww = this.tokens.getActions(ww);
        for (let sw = 0; sw < Ww.length;) {
          let Ow = Ww[sw++],
            Sw = Ww[sw++],
            Cw = Ww[sw++],
            Hw = sw == Ww.length || !xw,
            bw = Hw ? ww : ww.split(),
            mw = this.tokens.mainToken;
          if (bw.apply(Ow, Sw, mw ? mw.start : bw.pos, Cw), nw && console.log(vw + this.stackID(bw) + ` (via ${0==(65536&Ow)?"shift":`reduce of ${ow.getName(65535&Ow)}`} for ${ow.getName(Sw)} @ ${Kw}${bw==ww?"":", split"})`), Hw) return !0;
          bw.pos > Kw ? dw.push(bw) : xw.push(bw)
        }
        return !1
      }
      advanceFully(ww, dw) {
        let xw = ww.pos;
        for (;;) {
          if (!this.advanceStack(ww, null, null)) return !1;
          if (ww.pos > xw) return Ew(ww, dw), !0
        }
      }
      runRecovery(ww, dw, xw) {
        let sw = null,
          Kw = !1;
        for (let ow = 0; ow < ww.length; ow++) {
          let vw = ww[ow],
            Ow = dw[ow << 1],
            Ww = dw[1 + (ow << 1)],
            Sw = nw ? this.stackID(vw) + " -> " : "";
          if (vw.deadEnd) {
            if (Kw) continue;
            if (Kw = !0, vw.restart(), nw && console.log(Sw + this.stackID(vw) + " (restarted)"), this.advanceFully(vw, xw)) continue
          }
          let Cw = vw.split(),
            Hw = Sw;
          for (let ww = 0; ww < 10 && Cw.forceReduce(); ww++) {
            if (nw && console.log(Hw + this.stackID(Cw) + " (via force-reduce)"), this.advanceFully(Cw, xw)) break;
            nw && (Hw = this.stackID(Cw) + " -> ")
          }
          for (let ww of vw.recoverByInsert(Ow)) nw && console.log(Sw + this.stackID(ww) + " (via recover-insert)"), this.advanceFully(ww, xw);
          this.stream.end > vw.pos ? (Ww == vw.pos && (Ww++, Ow = 0), vw.recoverByDelete(Ow, Ww), nw && console.log(Sw + this.stackID(vw) + ` (via recover-delete ${this.parser.getName(Ow)})`), Ew(vw, xw)) : (!sw || sw.score < Cw.score) && (sw = Cw)
        }
        return sw
      }
      stackToTree(ww) {
        return ww.close(), sw.r.build({
          buffer: Ow.create(ww),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.Fb[0].from,
          length: ww.pos - this.Fb[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(ww) {
        let dw = (Vw || (Vw = new WeakMap)).get(ww);
        return dw || Vw.set(ww, dw = String.fromCodePoint(this.nextStackID++)), dw + ww
      }
    }

    function Ew(ww, dw) {
      for (let xw = 0; xw < dw.length; xw++) {
        let sw = dw[xw];
        if (sw.pos == ww.pos && sw.sameState(ww)) return void(dw[xw].score < ww.score && (dw[xw] = ww))
      }
      dw.push(ww)
    }
    class fw {
      constructor(ww, dw, xw) {
        this.source = ww, this.flags = dw, this.disabled = xw
      }
      allows(ww) {
        return !this.disabled || 0 == this.disabled[ww]
      }
    }
    const Jw = ww => ww;
    class pw extends sw.o {
      constructor(ww) {
        if (super(), this.wrappers = [], 14 != ww.version) throw new RangeError(`Parser version (${ww.version}) doesn't match runtime version (14)`);
        let dw = ww.nodeNames.split(" ");
        this.minRepeatTerm = dw.length;
        for (let sw = 0; sw < ww.repeatNodeCount; sw++) dw.push("");
        let xw = Object.keys(ww.topRules).map((dw => ww.topRules[dw][1])),
          Kw = [];
        for (let sw = 0; sw < dw.length; sw++) Kw.push([]);

        function ow(ww, dw, xw) {
          Kw[ww].push([dw, dw.deserialize(String(xw))])
        }
        if (ww.nodeProps)
          for (let Ow of ww.nodeProps) {
            let ww = Ow[0];
            "string" == typeof ww && (ww = sw.g[ww]);
            for (let dw = 1; dw < Ow.length;) {
              let xw = Ow[dw++];
              if (xw >= 0) ow(xw, ww, Ow[dw++]);
              else {
                let sw = Ow[dw + -xw];
                for (let Kw = -xw; Kw > 0; Kw--) ow(Ow[dw++], ww, sw);
                dw++
              }
            }
          }
        this.nodeSet = new sw.j(dw.map(((dw, ow) => sw.l.define({
          name: ow >= this.minRepeatTerm ? void 0 : dw,
          id: ow,
          props: Kw[ow],
          top: xw.indexOf(ow) > -1,
          error: 0 == ow,
          skipped: ww.skippedNodes && ww.skippedNodes.indexOf(ow) > -1
        })))), ww.propSources && (this.nodeSet = this.nodeSet.extend(...ww.propSources)), this.strict = !1, this.bufferLength = sw.b;
        let vw = Ww(ww.tokenData);
        this.context = ww.context, this.specializerSpecs = ww.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let sw = 0; sw < this.specializerSpecs.length; sw++) this.specialized[sw] = this.specializerSpecs[sw].term;
        this.specializers = this.specializerSpecs.map(Uw), this.states = Ww(ww.states, Uint32Array), this.data = Ww(ww.stateData), this.goto = Ww(ww.goto), this.maxTerm = ww.maxTerm, this.tokenizers = ww.tokenizers.map((ww => "number" == typeof ww ? new bw(vw, ww) : ww)), this.topRules = ww.topRules, this.dialects = ww.dialects || {}, this.dynamicPrecedences = ww.dynamicPrecedences || null, this.tokenPrecTable = ww.tokenPrec, this.termNames = ww.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(ww, dw, xw) {
        let sw = new yw(this, ww, dw, xw);
        for (let Kw of this.wrappers) sw = Kw(sw, ww, dw, xw);
        return sw
      }
      getGoto(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          sw = this.goto;
        if (dw >= sw[0]) return -1;
        for (let Kw = sw[dw + 1];;) {
          let dw = sw[Kw++],
            ow = 1 & dw,
            vw = sw[Kw++];
          if (ow && xw) return vw;
          for (let xw = Kw + (dw >> 1); Kw < xw; Kw++)
            if (sw[Kw] == ww) return vw;
          if (ow) return -1
        }
      }
      hasAction(ww, dw) {
        let xw = this.data;
        for (let sw = 0; sw < 2; sw++)
          for (let Kw, ow = this.stateSlot(ww, sw ? 2 : 1);; ow += 3) {
            if (65535 == (Kw = xw[ow])) {
              if (1 != xw[ow + 1]) {
                if (2 == xw[ow + 1]) return Tw(xw, ow + 2);
                break
              }
              Kw = xw[ow = Tw(xw, ow + 2)]
            }
            if (Kw == dw || 0 == Kw) return Tw(xw, ow + 1)
          }
        return 0
      }
      stateSlot(ww, dw) {
        return this.states[6 * ww + dw]
      }
      stateFlag(ww, dw) {
        return (this.stateSlot(ww, 0) & dw) > 0
      }
      validAction(ww, dw) {
        return !!this.allActions(ww, (ww => ww == dw || null))
      }
      allActions(ww, dw) {
        let xw = this.stateSlot(ww, 4),
          sw = xw ? dw(xw) : void 0;
        for (let Kw = this.stateSlot(ww, 1); null == sw; Kw += 3) {
          if (65535 == this.data[Kw]) {
            if (1 != this.data[Kw + 1]) break;
            Kw = Tw(this.data, Kw + 2)
          }
          sw = dw(Tw(this.data, Kw + 1))
        }
        return sw
      }
      nextStates(ww) {
        let dw = [];
        for (let xw = this.stateSlot(ww, 1);; xw += 3) {
          if (65535 == this.data[xw]) {
            if (1 != this.data[xw + 1]) break;
            xw = Tw(this.data, xw + 2)
          }
          if (0 == (1 & this.data[xw + 2])) {
            let ww = this.data[xw + 1];
            dw.some(((dw, xw) => 1 & xw && dw == ww)) || dw.push(this.data[xw], ww)
          }
        }
        return dw
      }
      configure(ww) {
        let dw = Object.assign(Object.create(pw.prototype), this);
        if (ww.props && (dw.nodeSet = this.nodeSet.extend(...ww.props)), ww.top) {
          let xw = this.topRules[ww.top];
          if (!xw) throw new RangeError(`Invalid top rule name ${ww.top}`);
          dw.top = xw
        }
        return ww.tokenizers && (dw.tokenizers = this.tokenizers.map((dw => {
          let xw = ww.tokenizers.find((ww => ww.from == dw));
          return xw ? xw.to : dw
        }))), ww.specializers && (dw.specializers = this.specializers.slice(), dw.specializerSpecs = this.specializerSpecs.map(((xw, sw) => {
          let Kw = ww.specializers.find((ww => ww.from == xw.external));
          if (!Kw) return xw;
          let ow = Object.assign(Object.assign({}, xw), {
            external: Kw.to
          });
          return dw.specializers[sw] = Uw(ow), ow
        }))), ww.contextTracker && (dw.context = ww.contextTracker), ww.dialect && (dw.dialect = this.parseDialect(ww.dialect)), null != ww.strict && (dw.strict = ww.strict), ww.wrap && (dw.wrappers = dw.wrappers.concat(ww.wrap)), null != ww.bufferLength && (dw.bufferLength = ww.bufferLength), dw
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(ww) {
        return this.termNames ? this.termNames[ww] : String(ww <= this.maxNode && this.nodeSet.types[ww].name || ww)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(ww) {
        let dw = this.dynamicPrecedences;
        return null == dw ? 0 : dw[ww] || 0
      }
      parseDialect(ww) {
        let dw = Object.keys(this.dialects),
          xw = dw.map((() => !1));
        if (ww)
          for (let Kw of ww.split(" ")) {
            let ww = dw.indexOf(Kw);
            ww >= 0 && (xw[ww] = !0)
          }
        let sw = null;
        for (let Kw = 0; Kw < dw.length; Kw++)
          if (!xw[Kw])
            for (let ww, xw = this.dialects[dw[Kw]]; 65535 != (ww = this.data[xw++]);)(sw || (sw = new Uint8Array(this.maxTerm + 1)))[ww] = 1;
        return new fw(ww, xw, sw)
      }
      static deserialize(ww) {
        return new pw(ww)
      }
    }

    function Tw(ww, dw) {
      return ww[dw] | ww[dw + 1] << 16
    }

    function Uw(ww) {
      if (ww.external) {
        let dw = ww.extend ? 1 : 0;
        return (xw, sw) => ww.external(xw, sw) << 1 | dw
      }
      return ww.get
    }
    var iw = xw(55160);
    const aw = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      Aw = new class {
        constructor(ww) {
          this.start = ww.start, this.shift = ww.shift || Jw, this.reduce = ww.reduce || Jw, this.reuse = ww.reuse || Jw, this.hash = ww.hash || (() => 0), this.strict = !1 !== ww.strict
        }
      }({
        start: !1,
        shift: (ww, dw) => 5 == dw || 6 == dw || 320 == dw ? ww : 321 == dw,
        strict: !1
      }),
      jw = new Dw(((ww, dw) => {
        let {
          next: xw
        } = ww;
        (125 == xw || -1 == xw || dw.context) && ww.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      hw = new Dw(((ww, dw) => {
        let xw, {
          next: sw
        } = ww;
        aw.indexOf(sw) > -1 || (47 != sw || 47 != (xw = ww.peek(1)) && 42 != xw) && (125 == sw || 59 == sw || -1 == sw || dw.context || ww.acceptToken(316))
      }), {
        contextual: !0
      }),
      qw = new Dw(((ww, dw) => {
        91 != ww.next || dw.context || ww.acceptToken(317)
      }), {
        contextual: !0
      }),
      uw = new Dw(((ww, dw) => {
        let {
          next: xw
        } = ww;
        if (43 == xw || 45 == xw) {
          if (ww.advance(), xw == ww.next) {
            ww.advance();
            let xw = !dw.context && dw.canShift(1);
            ww.acceptToken(xw ? 1 : 2)
          }
        } else 63 == xw && 46 == ww.peek(1) && (ww.advance(), ww.advance(), (ww.next < 48 || ww.next > 57) && ww.acceptToken(3))
      }), {
        contextual: !0
      });

    function rw(ww, dw) {
      return ww >= 65 && ww <= 90 || ww >= 97 && ww <= 122 || 95 == ww || ww >= 192 || !dw && ww >= 48 && ww <= 57
    }
    const lw = new Dw(((ww, dw) => {
        if (60 != ww.next || !dw.dialectEnabled(0)) return;
        if (ww.advance(), 47 == ww.next) return;
        let xw = 0;
        for (; aw.indexOf(ww.next) > -1;) ww.advance(), xw++;
        if (rw(ww.next, !0)) {
          for (ww.advance(), xw++; rw(ww.next, !1);) ww.advance(), xw++;
          for (; aw.indexOf(ww.next) > -1;) ww.advance(), xw++;
          if (44 == ww.next) return;
          for (let dw = 0;; dw++) {
            if (7 == dw) {
              if (!rw(ww.next, !0)) return;
              break
            }
            if (ww.next != "extends".charCodeAt(dw)) break;
            ww.advance(), xw++
          }
        }
        ww.acceptToken(4, -xw)
      })),
      kw = (0, iw.f)({
        "get set async static": iw.l.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": iw.l.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": iw.l.operatorKeyword,
        "let var const using function class extends": iw.l.definitionKeyword,
        "import export from": iw.l.moduleKeyword,
        "with debugger new": iw.l.keyword,
        TemplateString: iw.l.special(iw.l.string),
        super: iw.l.atom,
        BooleanLiteral: iw.l.bool,
        this: iw.l.self,
        null: iw.l.null,
        Star: iw.l.modifier,
        VariableName: iw.l.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": iw.l.function(iw.l.variableName),
        VariableDefinition: iw.l.definition(iw.l.variableName),
        Label: iw.l.labelName,
        PropertyName: iw.l.propertyName,
        PrivatePropertyName: iw.l.special(iw.l.propertyName),
        "CallExpression/MemberExpression/PropertyName": iw.l.function(iw.l.propertyName),
        "FunctionDeclaration/VariableDefinition": iw.l.function(iw.l.definition(iw.l.variableName)),
        "ClassDeclaration/VariableDefinition": iw.l.definition(iw.l.className),
        "NewExpression/VariableName": iw.l.className,
        PropertyDefinition: iw.l.definition(iw.l.propertyName),
        PrivatePropertyDefinition: iw.l.definition(iw.l.special(iw.l.propertyName)),
        UpdateOp: iw.l.updateOperator,
        "LineComment Hashbang": iw.l.lineComment,
        BlockComment: iw.l.blockComment,
        Number: iw.l.number,
        String: iw.l.string,
        Escape: iw.l.escape,
        ArithOp: iw.l.arithmeticOperator,
        LogicOp: iw.l.logicOperator,
        BitOp: iw.l.bitwiseOperator,
        CompareOp: iw.l.compareOperator,
        RegExp: iw.l.regexp,
        Equals: iw.l.definitionOperator,
        Arrow: iw.l.function(iw.l.punctuation),
        ": Spread": iw.l.punctuation,
        "( )": iw.l.paren,
        "[ ]": iw.l.squareBracket,
        "{ }": iw.l.brace,
        "InterpolationStart InterpolationEnd": iw.l.special(iw.l.brace),
        ".": iw.l.derefOperator,
        ", ;": iw.l.separator,
        "@": iw.l.meta,
        TypeName: iw.l.typeName,
        TypeDefinition: iw.l.definition(iw.l.typeName),
        "type enum interface implements namespace module declare": iw.l.definitionKeyword,
        "abstract global Privacy readonly override": iw.l.modifier,
        "is keyof unique infer asserts": iw.l.operatorKeyword,
        JSXAttributeValue: iw.l.attributeValue,
        JSXText: iw.l.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": iw.l.angleBracket,
        "JSXIdentifier JSXNameSpacedName": iw.l.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": iw.l.attributeName,
        "JSXBuiltin/JSXIdentifier": iw.l.standard(iw.l.tagName)
      }),
      Qw = {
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
      Rw = {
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
      zw = {
        __proto__: null,
        "<": 193
      },
      ew = pw.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: Aw,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [kw],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [hw, qw, uw, lw, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, jw, new mw("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new mw("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: ww => Qw[ww] || -1
        }, {
          term: 343,
          get: ww => Rw[ww] || -1
        }, {
          term: 95,
          get: ww => zw[ww] || -1
        }],
        tokenPrec: 15201
      });
    var Gw = xw(55153),
      Fw = xw(55133),
      Zw = xw(55142),
      Xw = xw(55126);
    const Bw = [(0, Xw.u)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, Xw.u)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, Xw.u)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, Xw.u)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, Xw.u)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, Xw.u)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, Xw.u)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, Xw.u)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, Xw.u)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, Xw.u)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, Xw.u)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      Lw = Bw.concat([(0, Xw.u)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, Xw.u)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, Xw.u)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      gw = new sw.n,
      wd = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function dd(ww) {
      return (dw, xw) => {
        let sw = dw.node.getChild("VariableDefinition");
        return sw && xw(sw, ww), !0
      }
    }
    const xd = ["FunctionDeclaration"],
      sd = {
        FunctionDeclaration: dd("function"),
        ClassDeclaration: dd("class"),
        ClassExpression: () => !0,
        EnumDeclaration: dd("constant"),
        TypeAliasDeclaration: dd("type"),
        NamespaceDeclaration: dd("namespace"),
        VariableDefinition(ww, dw) {
          ww.matchContext(xd) || dw(ww, "variable")
        },
        TypeDefinition(ww, dw) {
          dw(ww, "type")
        },
        __proto__: null
      };

    function Kd(ww, dw) {
      let xw = gw.get(dw);
      if (xw) return xw;
      let Kw = [],
        ow = !0;

      function vw(dw, xw) {
        let sw = ww.sliceString(dw.from, dw.to);
        Kw.push({
          label: sw,
          type: xw
        })
      }
      return dw.cursor(sw.d.IncludeAnonymous).iterate((dw => {
        if (ow) ow = !1;
        else if (dw.name) {
          let ww = sd[dw.name];
          if (ww && ww(dw, vw) || wd.has(dw.name)) return !1
        } else if (dw.to - dw.from > 8192) {
          for (let xw of Kd(ww, dw.node)) Kw.push(xw);
          return !1
        }
      })), gw.set(dw, Kw), Kw
    }
    const od = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      vd = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function Od(ww) {
      let dw = (0, Gw.kb)(ww.state).resolveInner(ww.pos, -1);
      if (vd.indexOf(dw.name) > -1) return null;
      let xw = "VariableName" == dw.name || dw.to - dw.from < 20 && od.test(ww.state.sliceDoc(dw.from, dw.to));
      if (!xw && !ww.explicit) return null;
      let sw = [];
      for (let Kw = dw; Kw; Kw = Kw.parent) wd.has(Kw.name) && (sw = sw.concat(Kd(ww.state.doc, Kw)));
      return {
        options: sw,
        from: xw ? dw.from : ww.pos,
        validFor: od
      }
    }
    const Wd = Gw.j.define({
        name: "javascript",
        parser: ew.configure({
          props: [Gw.X.add({
            IfStatement: (0, Gw.q)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, Gw.q)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: Gw.A,
            SwitchBody: ww => {
              let dw = ww.textAfter,
                xw = /^\s*\}/.test(dw),
                sw = /^\s*(case|default)\b/.test(dw);
              return ww.baseIndent + (xw ? 0 : sw ? 1 : 2) * ww.unit
            },
            Block: (0, Gw.y)({
              closing: "}"
            }),
            ArrowFunction: ww => ww.baseIndent + ww.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, Gw.q)({
              except: /^\s*{/
            }),
            JSXElement(ww) {
              let dw = /^\s*<\//.test(ww.textAfter);
              return ww.lineIndent(ww.node.from) + (dw ? 0 : ww.unit)
            },
            JSXEscape(ww) {
              let dw = /\s*\}/.test(ww.textAfter);
              return ww.lineIndent(ww.node.from) + (dw ? 0 : ww.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": ww => ww.column(ww.node.from) + ww.unit
          }), Gw.O.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": Gw.H,
            BlockComment: ww => ({
              from: ww.from + 2,
              to: ww.to - 2
            }),
            JSXElement(ww) {
              let dw = ww.firstChild;
              if (!dw || "JSXSelfClosingTag" == dw.name) return null;
              let xw = ww.lastChild;
              return {
                from: dw.to,
                to: xw.type.isError ? ww.to : xw.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(ww) {
              var dw;
              let xw = null === (dw = ww.firstChild) || void 0 === dw ? void 0 : dw.nextSibling,
                sw = ww.lastChild;
              return !xw || xw.type.isError ? null : {
                from: xw.to,
                to: sw.type.isError ? ww.to : sw.from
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
      Sd = {
        test: ww => /^JSX/.test(ww.name),
        facet: (0, Gw.w)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      Cd = Wd.configure({
        dialect: "ts"
      }, "typescript"),
      Hd = Wd.configure({
        dialect: "jsx",
        props: [Gw.fb.add((ww => ww.isTop ? [Sd] : void 0))]
      }),
      bd = Wd.configure({
        dialect: "jsx ts",
        props: [Gw.fb.add((ww => ww.isTop ? [Sd] : void 0))]
      }, "typescript");
    let md = ww => ({
      label: ww,
      type: "keyword"
    });
    const Dd = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(md),
      Yd = Dd.concat(["declare", "implements", "private", "protected", "public"].map(md));

    function td() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        dw = ww.jsx ? ww.typescript ? bd : Hd : ww.typescript ? Cd : Wd,
        xw = ww.typescript ? Lw.concat(Yd) : Bw.concat(Dd);
      return new Gw.l(dw, [Wd.data.of({
        autocomplete: (0, Xw.q)(vd, (0, Xw.m)(xw))
      }), Wd.data.of({
        autocomplete: Od
      }), ww.jsx ? nd : []])
    }

    function cd(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ww.length;
      for (let sw = null === dw || void 0 === dw ? void 0 : dw.firstChild; sw; sw = sw.nextSibling)
        if ("JSXIdentifier" == sw.name || "JSXBuiltin" == sw.name || "JSXNamespacedName" == sw.name || "JSXMemberExpression" == sw.name) return ww.sliceString(sw.from, Math.min(sw.to, xw));
      return ""
    }
    const Md = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      nd = Zw.g.inputHandler.of(((ww, dw, xw, sw, Kw) => {
        if ((Md ? ww.composing : ww.compositionStarted) || ww.state.readOnly || dw != xw || ">" != sw && "/" != sw || !Wd.isActiveAt(ww.state, dw, -1)) return !1;
        let ow = Kw(),
          {
            state: vw
          } = ow,
          Ow = vw.changeByRange((ww => {
            var dw;
            let xw, {
                head: Kw
              } = ww,
              ow = (0, Gw.kb)(vw).resolveInner(Kw - 1, -1);
            if ("JSXStartTag" == ow.name && (ow = ow.parent), vw.doc.sliceString(Kw - 1, Kw) != sw || "JSXAttributeValue" == ow.name && ow.to > Kw);
            else {
              if (">" == sw && "JSXFragmentTag" == ow.name) return {
                range: ww,
                changes: {
                  from: Kw,
                  insert: "</>"
                }
              };
              if ("/" == sw && "JSXStartCloseTag" == ow.name) {
                let ww = ow.parent,
                  sw = ww.parent;
                if (sw && ww.from == Kw - 2 && ((xw = cd(vw.doc, sw.firstChild, Kw)) || "JSXFragmentTag" == (null === (dw = sw.firstChild) || void 0 === dw ? void 0 : dw.name))) {
                  let ww = `${xw}>`;
                  return {
                    range: Fw.k.cursor(Kw + ww.length, -1),
                    changes: {
                      from: Kw,
                      insert: ww
                    }
                  }
                }
              } else if (">" == sw) {
                let dw = function(ww) {
                  for (;;) {
                    if ("JSXOpenTag" == ww.name || "JSXSelfClosingTag" == ww.name || "JSXFragmentTag" == ww.name) return ww;
                    if ("JSXEscape" == ww.name || !ww.parent) return null;
                    ww = ww.parent
                  }
                }(ow);
                if (dw && "JSXOpenTag" == dw.name && !/^\/?>|^<\//.test(vw.doc.sliceString(Kw, Kw + 2)) && (xw = cd(vw.doc, dw, Kw))) return {
                  range: ww,
                  changes: {
                    from: Kw,
                    insert: `</${xw}>`
                  }
                }
              }
            }
            return {
              range: ww
            }
          }));
        return !Ow.changes.empty && (ww.dispatch([ow, vw.update(Ow, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55153: (ww, dw, xw) => {
    xw.d(dw, {
      $: () => aw,
      A: () => zw,
      D: () => nd,
      H: () => Bw,
      K: () => Cd,
      O: () => Xw,
      P: () => Mw,
      S: () => iw,
      W: () => Aw,
      X: () => hw,
      Y: () => Fw,
      bb: () => Uw,
      db: () => ed,
      e: () => Id,
      fb: () => Hw,
      gb: () => Ed,
      i: () => jw,
      ib: () => tw,
      j: () => Dw,
      kb: () => Yw,
      l: () => pw,
      m: () => kd,
      q: () => ew,
      u: () => pd,
      w: () => Cw,
      y: () => Qw
    });
    var sw, Kw = xw(55157),
      ow = xw(55133),
      vw = xw(55142),
      Ow = xw(55160),
      Ww = xw(55148);
    const Sw = new Kw.g;

    function Cw(ww) {
      return ow.m.define({
        combine: ww ? dw => dw.concat(ww) : void 0
      })
    }
    const Hw = new Kw.g;
    class bw {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = ww, this.name = sw, ow.l.prototype.hasOwnProperty("tree") || Object.defineProperty(ow.l.prototype, "tree", {
          get() {
            return Yw(this)
          }
        }), this.parser = dw, this.extension = [Jw.of(this), ow.l.languageData.of(((ww, dw, xw) => {
          let sw = mw(ww, dw, xw),
            Kw = sw.type.prop(Sw);
          if (!Kw) return [];
          let ow = ww.facet(Kw),
            vw = sw.type.prop(Hw);
          if (vw) {
            let Kw = sw.resolve(dw - sw.from, xw);
            for (let dw of vw)
              if (dw.test(Kw, ww)) {
                let xw = ww.facet(dw.facet);
                return "replace" == dw.type ? xw : xw.concat(ow)
              }
          }
          return ow
        }))].concat(xw)
      }
      isActiveAt(ww, dw) {
        return mw(ww, dw, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(Sw) == this.data
      }
      findRegions(ww) {
        let dw = ww.facet(Jw);
        if ((null === dw || void 0 === dw ? void 0 : dw.data) == this.data) return [{
          from: 0,
          to: ww.doc.length
        }];
        if (!dw || !dw.allowsNesting) return [];
        let xw = [],
          sw = (ww, dw) => {
            if (ww.prop(Sw) == this.data) return void xw.push({
              from: dw,
              to: dw + ww.length
            });
            let ow = ww.prop(Kw.g.mounted);
            if (ow) {
              if (ow.tree.prop(Sw) == this.data) {
                if (ow.overlay)
                  for (let ww of ow.overlay) xw.push({
                    from: ww.from + dw,
                    to: ww.to + dw
                  });
                else xw.push({
                  from: dw,
                  to: dw + ww.length
                });
                return
              }
              if (ow.overlay) {
                let ww = xw.length;
                if (sw(ow.tree, ow.overlay[0].from + dw), xw.length > ww) return
              }
            }
            for (let xw = 0; xw < ww.children.length; xw++) {
              let ow = ww.children[xw];
              ow instanceof Kw.r && sw(ow, ww.positions[xw] + dw)
            }
          };
        return sw(Yw(ww), 0), xw
      }
      get allowsNesting() {
        return !0
      }
    }

    function mw(ww, dw, xw) {
      let sw = ww.facet(Jw),
        ow = Yw(ww).topNode;
      if (!sw || sw.allowsNesting)
        for (let vw = ow; vw; vw = vw.enter(dw, xw, Kw.d.ExcludeBuffers | Kw.d.EnterBracketed)) vw.type.isTop && (ow = vw);
      return ow
    }
    bw.setState = ow.B.define();
    class Dw extends bw {
      constructor(ww, dw, xw) {
        super(ww, dw, [], xw), this.parser = dw
      }
      static define(ww) {
        let dw = Cw(ww.languageData);
        return new Dw(dw, ww.parser.configure({
          props: [Sw.add((ww => ww.isTop ? dw : void 0))]
        }), ww.name)
      }
      configure(ww, dw) {
        return new Dw(this.data, this.parser.configure(ww), dw || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function Yw(ww) {
      let dw = ww.field(bw.state, !1);
      return dw ? dw.tree : Kw.r.empty
    }

    function tw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww.doc.length;
      var xw;
      return (null === (xw = ww.field(bw.state, !1)) || void 0 === xw ? void 0 : xw.context.isDone(dw)) || !1
    }

    function Mw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww.viewport.to,
        xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        sw = function(ww, dw) {
          let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var sw;
          let Kw = null === (sw = ww.field(bw.state, !1)) || void 0 === sw ? void 0 : sw.context;
          if (!Kw) return null;
          let ow = Kw.viewport;
          Kw.updateViewport({
            from: 0,
            to: dw
          });
          let vw = Kw.isDone(dw) || Kw.work(xw, dw) ? Kw.tree : null;
          return Kw.updateViewport(ow), vw
        }(ww.state, dw, xw);
      return sw != Yw(ww.state) && ww.dispatch({}), !!sw
    }
    class nw {
      constructor(ww) {
        this.doc = ww, this.cursorPos = 0, this.string = "", this.cursor = ww.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(ww) {
        return this.string = this.cursor.next(ww - this.cursorPos).value, this.cursorPos = ww + this.string.length, this.cursorPos - this.string.length
      }
      chunk(ww) {
        return this.syncTo(ww), this.string
      }
      get lineChunks() {
        return !0
      }
      read(ww, dw) {
        let xw = this.cursorPos - this.string.length;
        return ww < xw || dw >= this.cursorPos ? this.doc.sliceString(ww, dw) : this.string.slice(ww - xw, dw - xw)
      }
    }
    let Vw = null;
    class Iw {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          sw = arguments.length > 3 ? arguments[3] : void 0,
          Kw = arguments.length > 4 ? arguments[4] : void 0,
          ow = arguments.length > 5 ? arguments[5] : void 0,
          vw = arguments.length > 6 ? arguments[6] : void 0,
          Ow = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = ww, this.state = dw, this.fragments = xw, this.tree = sw, this.treeLen = Kw, this.viewport = ow, this.skipped = vw, this.scheduleOn = Ow, this.parse = null, this.tempSkipped = []
      }
      static create(ww, dw, xw) {
        return new Iw(ww, dw, [], Kw.r.empty, 0, xw, [], null)
      }
      startParse() {
        return this.parser.startParse(new nw(this.state.doc), this.fragments)
      }
      work(ww, dw) {
        return null != dw && dw >= this.state.doc.length && (dw = void 0), this.tree != Kw.r.empty && this.isDone(null !== dw && void 0 !== dw ? dw : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var xw;
          if ("number" == typeof ww) {
            let dw = Date.now() + ww;
            ww = () => Date.now() > dw
          }
          for (this.parse || (this.parse = this.startParse()), null != dw && (null == this.parse.stoppedAt || this.parse.stoppedAt > dw) && dw < this.state.doc.length && this.parse.stopAt(dw);;) {
            let sw = this.parse.advance();
            if (sw) {
              if (this.fragments = this.withoutTempSkipped(Kw.p.addTree(sw, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (xw = this.parse.stoppedAt) && void 0 !== xw ? xw : this.state.doc.length, this.tree = sw, this.parse = null, !(this.treeLen < (null !== dw && void 0 !== dw ? dw : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (ww()) return !1
          }
        }))
      }
      takeTree() {
        let ww, dw;
        this.parse && (ww = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > ww) && this.parse.stopAt(ww), this.withContext((() => {
          for (; !(dw = this.parse.advance()););
        })), this.treeLen = ww, this.tree = dw, this.fragments = this.withoutTempSkipped(Kw.p.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(ww) {
        let dw = Vw;
        Vw = this;
        try {
          return ww()
        } finally {
          Vw = dw
        }
      }
      withoutTempSkipped(ww) {
        for (let dw; dw = this.tempSkipped.pop();) ww = Nw(ww, dw.from, dw.to);
        return ww
      }
      changes(ww, dw) {
        let {
          fragments: xw,
          tree: sw,
          treeLen: ow,
          viewport: vw,
          skipped: Ow
        } = this;
        if (this.takeTree(), !ww.empty) {
          let dw = [];
          if (ww.iterChangedRanges(((ww, xw, sw, Kw) => dw.push({
              fromA: ww,
              toA: xw,
              fromB: sw,
              toB: Kw
            }))), xw = Kw.p.applyChanges(xw, dw), sw = Kw.r.empty, ow = 0, vw = {
              from: ww.mapPos(vw.from, -1),
              to: ww.mapPos(vw.to, 1)
            }, this.skipped.length) {
            Ow = [];
            for (let dw of this.skipped) {
              let xw = ww.mapPos(dw.from, 1),
                sw = ww.mapPos(dw.to, -1);
              xw < sw && Ow.push({
                from: xw,
                to: sw
              })
            }
          }
        }
        return new Iw(this.parser, dw, xw, sw, ow, vw, Ow, this.scheduleOn)
      }
      updateViewport(ww) {
        if (this.viewport.from == ww.from && this.viewport.to == ww.to) return !1;
        this.viewport = ww;
        let dw = this.skipped.length;
        for (let xw = 0; xw < this.skipped.length; xw++) {
          let {
            from: dw,
            to: sw
          } = this.skipped[xw];
          dw < ww.to && sw > ww.from && (this.fragments = Nw(this.fragments, dw, sw), this.skipped.splice(xw--, 1))
        }
        return !(this.skipped.length >= dw) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(ww, dw) {
        this.skipped.push({
          from: ww,
          to: dw
        })
      }
      static getSkippingParser(ww) {
        return new class extends Kw.o {
          createParse(dw, xw, sw) {
            let ow = sw[0].from,
              vw = sw[sw.length - 1].to;
            return {
              parsedPos: ow,
              advance() {
                let dw = Vw;
                if (dw) {
                  for (let ww of sw) dw.tempSkipped.push(ww);
                  ww && (dw.scheduleOn = dw.scheduleOn ? Promise.all([dw.scheduleOn, ww]) : ww)
                }
                return this.parsedPos = vw, new Kw.r(Kw.l.none, [], [], vw - ow)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(ww) {
        ww = Math.min(ww, this.state.doc.length);
        let dw = this.fragments;
        return this.treeLen >= ww && dw.length && 0 == dw[0].from && dw[0].to >= ww
      }
      static get() {
        return Vw
      }
    }

    function Nw(ww, dw, xw) {
      return Kw.p.applyChanges(ww, [{
        fromA: dw,
        toA: xw,
        fromB: dw,
        toB: xw
      }])
    }
    class Pw {
      constructor(ww) {
        this.context = ww, this.tree = ww.tree
      }
      apply(ww) {
        if (!ww.docChanged && this.tree == this.context.tree) return this;
        let dw = this.context.changes(ww.changes, ww.state),
          xw = this.context.treeLen == ww.startState.doc.length ? void 0 : Math.max(ww.changes.mapPos(this.context.treeLen), dw.viewport.to);
        return dw.work(20, xw) || dw.takeTree(), new Pw(dw)
      }
      static init(ww) {
        let dw = Math.min(3e3, ww.doc.length),
          xw = Iw.create(ww.facet(Jw).parser, ww, {
            from: 0,
            to: dw
          });
        return xw.work(20, dw) || xw.takeTree(), new Pw(xw)
      }
    }
    bw.state = ow.F.define({
      create: Pw.init,
      update(ww, dw) {
        for (let xw of dw.effects)
          if (xw.is(bw.setState)) return xw.value;
        return dw.startState.facet(Jw) != dw.state.facet(Jw) ? Pw.init(dw.state) : ww.apply(dw)
      }
    });
    let yw = ww => {
      let dw = setTimeout((() => ww()), 500);
      return () => clearTimeout(dw)
    };
    "undefined" != typeof requestIdleCallback && (yw = ww => {
      let dw = -1,
        xw = setTimeout((() => {
          dw = requestIdleCallback(ww, {
            timeout: 400
          })
        }), 100);
      return () => dw < 0 ? clearTimeout(xw) : cancelIdleCallback(dw)
    });
    const Ew = "undefined" != typeof navigator && (null === (sw = navigator.scheduling) || void 0 === sw ? void 0 : sw.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      fw = vw.j.fromClass(class {
        constructor(ww) {
          this.view = ww, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(ww) {
          let dw = this.view.state.field(bw.state).context;
          (dw.updateViewport(ww.view.viewport) || this.view.viewport.to > dw.treeLen) && this.scheduleWork(), (ww.docChanged || ww.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(dw)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: ww
          } = this.view, dw = ww.field(bw.state);
          dw.tree == dw.context.tree && dw.context.isDone(ww.doc.length) || (this.working = yw(this.work))
        }
        work(ww) {
          this.working = null;
          let dw = Date.now();
          if (this.chunkEnd < dw && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = dw + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: xw,
            viewport: {
              to: sw
            }
          } = this.view, Kw = xw.field(bw.state);
          if (Kw.tree == Kw.context.tree && Kw.context.isDone(sw + 1e5)) return;
          let ow = Date.now() + Math.min(this.chunkBudget, 100, ww && !Ew ? Math.max(25, ww.timeRemaining() - 5) : 1e9),
            vw = Kw.context.treeLen < sw && xw.doc.length > sw + 1e3,
            Ow = Kw.context.work((() => Ew && Ew() || Date.now() > ow), sw + (vw ? 0 : 1e5));
          this.chunkBudget -= Date.now() - dw, (Ow || this.chunkBudget <= 0) && (Kw.context.takeTree(), this.view.dispatch({
            effects: bw.setState.of(new Pw(Kw.context))
          })), this.chunkBudget > 0 && (!Ow || vw) && this.scheduleWork(), this.checkAsyncSchedule(Kw.context)
        }
        checkAsyncSchedule(ww) {
          ww.scheduleOn && (this.workScheduled++, ww.scheduleOn.then((() => this.scheduleWork())).catch((ww => (0, vw.Y)(this.view.state, ww))).then((() => this.workScheduled--)), ww.scheduleOn = null)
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
      Jw = ow.m.define({
        combine: ww => ww.length ? ww[0] : null,
        enables: ww => [bw.state, fw, vw.g.contentAttributes.compute([ww], (dw => {
          let xw = dw.facet(ww);
          return xw && xw.name ? {
            "data-language": xw.name
          } : {}
        }))]
      });
    class pw {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = ww, this.support = dw, this.extension = [ww, dw]
      }
    }
    const Tw = ow.m.define(),
      Uw = ow.m.define({
        combine: ww => {
          if (!ww.length) return "  ";
          let dw = ww[0];
          if (!dw || /\S/.test(dw) || Array.from(dw).some((ww => ww != dw[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(ww[0]));
          return dw
        }
      });

    function iw(ww) {
      let dw = ww.facet(Uw);
      return 9 == dw.charCodeAt(0) ? ww.tabSize * dw.length : dw.length
    }

    function aw(ww, dw) {
      let xw = "",
        sw = ww.tabSize,
        Kw = ww.facet(Uw)[0];
      if ("\t" == Kw) {
        for (; dw >= sw;) xw += "\t", dw -= sw;
        Kw = " "
      }
      for (let ow = 0; ow < dw; ow++) xw += Kw;
      return xw
    }

    function Aw(ww, dw) {
      ww instanceof ow.l && (ww = new jw(ww));
      for (let sw of ww.state.facet(Tw)) {
        let xw = sw(ww, dw);
        if (void 0 !== xw) return xw
      }
      let xw = Yw(ww.state);
      return xw.length >= dw ? function(ww, dw, xw) {
        let sw = dw.resolveStack(xw),
          Kw = dw.resolveInner(xw, -1).resolve(xw, 0).enterUnfinishedNodesBefore(xw);
        if (Kw != sw.node) {
          let ww = [];
          for (let dw = Kw; dw && !(dw.from < sw.node.from || dw.to > sw.node.to || dw.from == sw.node.from && dw.type == sw.node.type); dw = dw.parent) ww.push(dw);
          for (let dw = ww.length - 1; dw >= 0; dw--) sw = {
            node: ww[dw],
            next: sw
          }
        }
        return qw(sw, ww, xw)
      }(ww, xw, dw) : null
    }
    class jw {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = ww, this.options = dw, this.unit = iw(ww)
      }
      lineAt(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          xw = this.state.doc.lineAt(ww),
          {
            simulateBreak: sw,
            simulateDoubleBreak: Kw
          } = this.options;
        return null != sw && sw >= xw.from && sw <= xw.to ? Kw && sw == ww ? {
          text: "",
          from: ww
        } : (dw < 0 ? sw < ww : sw <= ww) ? {
          text: xw.text.slice(sw - xw.from),
          from: sw
        } : {
          text: xw.text.slice(0, sw - xw.from),
          from: xw.from
        } : xw
      }
      textAfterPos(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && ww == this.options.simulateBreak) return "";
        let {
          text: xw,
          from: sw
        } = this.lineAt(ww, dw);
        return xw.slice(ww - sw, Math.min(xw.length, ww + 100 - sw))
      }
      column(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: xw,
            from: sw
          } = this.lineAt(ww, dw),
          Kw = this.countColumn(xw, ww - sw),
          ow = this.options.overrideIndentation ? this.options.overrideIndentation(sw) : -1;
        return ow > -1 && (Kw += ow - this.countColumn(xw, xw.search(/\S|$/))), Kw
      }
      countColumn(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww.length;
        return (0, ow.T)(ww, this.state.tabSize, dw)
      }
      lineIndent(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: xw,
            from: sw
          } = this.lineAt(ww, dw),
          Kw = this.options.overrideIndentation;
        if (Kw) {
          let ww = Kw(sw);
          if (ww > -1) return ww
        }
        return this.countColumn(xw, xw.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const hw = new Kw.g;

    function qw(ww, dw, xw) {
      for (let sw = ww; sw; sw = sw.next) {
        let ww = uw(sw.node);
        if (ww) return ww(lw.create(dw, xw, sw))
      }
      return 0
    }

    function uw(ww) {
      let dw = ww.type.prop(hw);
      if (dw) return dw;
      let xw, sw = ww.firstChild;
      if (sw && (xw = sw.type.prop(Kw.g.closedBy))) {
        let dw = ww.lastChild,
          sw = dw && xw.indexOf(dw.name) > -1;
        return ww => Rw(ww, !0, 1, void 0, sw && ! function(ww) {
          return ww.pos == ww.options.simulateBreak && ww.options.simulateDoubleBreak
        }(ww) ? dw.from : void 0)
      }
      return null == ww.parent ? rw : null
    }

    function rw() {
      return 0
    }
    class lw extends jw {
      constructor(ww, dw, xw) {
        super(ww.state, ww.options), this.base = ww, this.pos = dw, this.context = xw
      }
      get node() {
        return this.context.node
      }
      static create(ww, dw, xw) {
        return new lw(ww, dw, xw)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(ww) {
        let dw = this.state.doc.lineAt(ww.from);
        for (;;) {
          let xw = ww.resolve(dw.from);
          for (; xw.parent && xw.parent.from == xw.from;) xw = xw.parent;
          if (kw(xw, ww)) break;
          dw = this.state.doc.lineAt(xw.from)
        }
        return this.lineIndent(dw.from)
      }
      continue () {
        return qw(this.context.next, this.base, this.pos)
      }
    }

    function kw(ww, dw) {
      for (let xw = dw; xw; xw = xw.parent)
        if (ww == xw) return !0;
      return !1
    }

    function Qw(ww) {
      let {
        closing: dw,
        align: xw = !0,
        units: sw = 1
      } = ww;
      return ww => Rw(ww, xw, sw, dw)
    }

    function Rw(ww, dw, xw, sw, Kw) {
      let ow = ww.textAfter,
        vw = ow.match(/^\s*/)[0].length,
        Ow = sw && ow.slice(vw, vw + sw.length) == sw || Kw == ww.pos + vw,
        Ww = dw ? function(ww) {
          let dw = ww.node,
            xw = dw.childAfter(dw.from),
            sw = dw.lastChild;
          if (!xw) return null;
          let Kw = ww.options.simulateBreak,
            ow = ww.state.doc.lineAt(xw.from),
            vw = null == Kw || Kw <= ow.from ? ow.to : Math.min(ow.to, Kw);
          for (let Ow = xw.to;;) {
            let ww = dw.childAfter(Ow);
            if (!ww || ww == sw) return null;
            if (!ww.type.isSkipped) {
              if (ww.from >= vw) return null;
              let dw = /^ */.exec(ow.text.slice(xw.to - ow.from))[0].length;
              return {
                from: xw.from,
                to: xw.to + dw
              }
            }
            Ow = ww.to
          }
        }(ww) : null;
      return Ww ? Ow ? ww.column(Ww.from) : ww.column(Ww.to) : ww.baseIndent + (Ow ? 0 : ww.unit * xw)
    }
    const zw = ww => ww.baseIndent;

    function ew() {
      let {
        except: ww,
        units: dw = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return xw => {
        let sw = ww && ww.test(xw.textAfter);
        return xw.baseIndent + (sw ? 0 : dw * xw.unit)
      }
    }
    const Gw = 200;

    function Fw() {
      return ow.l.transactionFilter.of((ww => {
        if (!ww.docChanged || !ww.isUserEvent("input.type") && !ww.isUserEvent("input.complete")) return ww;
        let dw = ww.startState.languageDataAt("indentOnInput", ww.startState.selection.main.head);
        if (!dw.length) return ww;
        let xw = ww.newDoc,
          {
            head: sw
          } = ww.newSelection.main,
          Kw = xw.lineAt(sw);
        if (sw > Kw.from + Gw) return ww;
        let ow = xw.sliceString(Kw.from, sw);
        if (!dw.some((ww => ww.test(ow)))) return ww;
        let {
          state: vw
        } = ww, Ow = -1, Ww = [];
        for (let {
            head: Sw
          }
          of vw.selection.Fb) {
          let ww = vw.doc.lineAt(Sw);
          if (ww.from == Ow) continue;
          Ow = ww.from;
          let dw = Aw(vw, ww.from);
          if (null == dw) continue;
          let xw = /^\s*/.exec(ww.text)[0],
            sw = aw(vw, dw);
          xw != sw && Ww.push({
            from: ww.from,
            to: ww.from + xw.length,
            insert: sw
          })
        }
        return Ww.length ? [ww, {
          changes: Ww,
          sequential: !0
        }] : ww
      }))
    }
    const Zw = ow.m.define(),
      Xw = new Kw.g;

    function Bw(ww) {
      let dw = ww.firstChild,
        xw = ww.lastChild;
      return dw && dw.to < xw.from ? {
        from: dw.to,
        to: xw.type.isError ? ww.to : xw.from
      } : null
    }

    function Lw(ww) {
      let dw = ww.lastChild;
      return dw && dw.to == ww.to && dw.type.isError
    }

    function gw(ww, dw, xw) {
      for (let sw of ww.facet(Zw)) {
        let Kw = sw(ww, dw, xw);
        if (Kw) return Kw
      }
      return function(ww, dw, xw) {
        let sw = Yw(ww);
        if (sw.length < xw) return null;
        let Kw = null;
        for (let ow = sw.resolveStack(xw, 1); ow; ow = ow.next) {
          let vw = ow.node;
          if (vw.to <= xw || vw.from > xw) continue;
          if (Kw && vw.from < dw) break;
          let Ow = vw.type.prop(Xw);
          if (Ow && (vw.to < sw.length - 50 || sw.length == ww.doc.length || !Lw(vw))) {
            let sw = Ow(vw, ww);
            sw && sw.from <= xw && sw.from >= dw && sw.to > xw && (Kw = sw)
          }
        }
        return Kw
      }(ww, dw, xw)
    }

    function wd(ww, dw) {
      let xw = dw.mapPos(ww.from, 1),
        sw = dw.mapPos(ww.to, -1);
      return xw >= sw ? void 0 : {
        from: xw,
        to: sw
      }
    }
    const dd = ow.B.define({
        map: wd
      }),
      xd = ow.B.define({
        map: wd
      });

    function sd(ww) {
      let dw = [];
      for (let {
          head: xw
        }
        of ww.state.selection.Fb) dw.some((ww => ww.from <= xw && ww.to >= xw)) || dw.push(ww.lineBlockAt(xw));
      return dw
    }
    const Kd = ow.F.define({
      create: () => vw.d.none,
      update(ww, dw) {
        dw.isUserEvent("delete") && dw.changes.iterChangedRanges(((dw, xw) => ww = od(ww, dw, xw))), ww = ww.map(dw.changes);
        for (let xw of dw.effects)
          if (xw.is(dd) && !Od(ww, xw.value.from, xw.value.to)) {
            let {
              preparePlaceholder: sw
            } = dw.state.facet(bd), Kw = sw ? vw.d.replace({
              widget: new td(sw(dw.state, xw.value))
            }) : Yd;
            ww = ww.update({
              add: [Kw.range(xw.value.from, xw.value.to)]
            })
          } else xw.is(xd) && (ww = ww.update({
            filter: (ww, dw) => xw.value.from != ww || xw.value.to != dw,
            filterFrom: xw.value.from,
            filterTo: xw.value.to
          }));
        return dw.selection && (ww = od(ww, dw.selection.main.head)), ww
      },
      provide: ww => vw.g.Nd.from(ww),
      toJSON(ww, dw) {
        let xw = [];
        return ww.between(0, dw.doc.length, ((ww, dw) => {
          xw.push(ww, dw)
        })), xw
      },
      fromJSON(ww) {
        if (!Array.isArray(ww) || ww.length % 2) throw new RangeError("Invalid JSON for fold state");
        let dw = [];
        for (let xw = 0; xw < ww.length;) {
          let sw = ww[xw++],
            Kw = ww[xw++];
          if ("number" != typeof sw || "number" != typeof Kw) throw new RangeError("Invalid JSON for fold state");
          dw.push(Yd.range(sw, Kw))
        }
        return vw.d.set(dw, !0)
      }
    });

    function od(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dw,
        sw = !1;
      return ww.between(dw, xw, ((ww, Kw) => {
        ww < xw && Kw > dw && (sw = !0)
      })), sw ? ww.update({
        filterFrom: dw,
        filterTo: xw,
        filter: (ww, sw) => ww >= xw || sw <= dw
      }) : ww
    }

    function vd(ww, dw, xw) {
      var sw;
      let Kw = null;
      return null === (sw = ww.field(Kd, !1)) || void 0 === sw || sw.between(dw, xw, ((ww, dw) => {
        (!Kw || Kw.from > ww) && (Kw = {
          from: ww,
          to: dw
        })
      })), Kw
    }

    function Od(ww, dw, xw) {
      let sw = !1;
      return ww.between(dw, dw, ((ww, Kw) => {
        ww == dw && Kw == xw && (sw = !0)
      })), sw
    }

    function Wd(ww, dw) {
      return ww.field(Kd, !1) ? dw : dw.concat(ow.B.appendConfig.of(md()))
    }

    function Sd(ww, dw) {
      let xw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        sw = ww.state.doc.lineAt(dw.from).number,
        Kw = ww.state.doc.lineAt(dw.to).number;
      return vw.g.announce.of(`${ww.state.phrase(xw?"Folded lines":"Unfolded lines")} ${sw} ${ww.state.phrase("to")} ${Kw}.`)
    }
    const Cd = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: ww => {
          for (let dw of sd(ww)) {
            let xw = gw(ww.state, dw.from, dw.to);
            if (xw) return ww.dispatch({
              effects: Wd(ww.state, [dd.of(xw), Sd(ww, xw)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: ww => {
          if (!ww.state.field(Kd, !1)) return !1;
          let dw = [];
          for (let xw of sd(ww)) {
            let sw = vd(ww.state, xw.from, xw.to);
            sw && dw.push(xd.of(sw), Sd(ww, sw, !1))
          }
          return dw.length && ww.dispatch({
            effects: dw
          }), dw.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: ww => {
          let {
            state: dw
          } = ww, xw = [];
          for (let sw = 0; sw < dw.doc.length;) {
            let Kw = ww.lineBlockAt(sw),
              ow = gw(dw, Kw.from, Kw.to);
            ow && xw.push(dd.of(ow)), sw = (ow ? ww.lineBlockAt(ow.to) : Kw).to + 1
          }
          return xw.length && ww.dispatch({
            effects: Wd(ww.state, xw)
          }), !!xw.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: ww => {
          let dw = ww.state.field(Kd, !1);
          if (!dw || !dw.size) return !1;
          let xw = [];
          return dw.between(0, ww.state.doc.length, ((ww, dw) => {
            xw.push(xd.of({
              from: ww,
              to: dw
            }))
          })), ww.dispatch({
            effects: xw
          }), !0
        }
      }],
      Hd = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      bd = ow.m.define({
        combine: ww => (0, ow.Q)(ww, Hd)
      });

    function md(ww) {
      let dw = [Kd, Vd];
      return ww && dw.push(bd.of(ww)), dw
    }

    function Dd(ww, dw) {
      let {
        state: xw
      } = ww, sw = xw.facet(bd), Kw = dw => {
        let xw = ww.lineBlockAt(ww.posAtDOM(dw.target)),
          sw = vd(ww.state, xw.from, xw.to);
        sw && ww.dispatch({
          effects: xd.of(sw)
        }), dw.preventDefault()
      };
      if (sw.placeholderDOM) return sw.placeholderDOM(ww, Kw, dw);
      let ow = document.createElement("span");
      return ow.textContent = sw.placeholderText, ow.setAttribute("aria-label", xw.phrase("folded code")), ow.title = xw.phrase("unfold"), ow.className = "cm-foldPlaceholder", ow.onclick = Kw, ow
    }
    const Yd = vw.d.replace({
      widget: new class extends vw.n {
        toDOM(ww) {
          return Dd(ww, null)
        }
      }
    });
    class td extends vw.n {
      constructor(ww) {
        super(), this.value = ww
      }
      eq(ww) {
        return this.value == ww.value
      }
      toDOM(ww) {
        return Dd(ww, this.value)
      }
    }
    const cd = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class Md extends vw.h {
      constructor(ww, dw) {
        super(), this.config = ww, this.open = dw
      }
      eq(ww) {
        return this.config == ww.config && this.open == ww.open
      }
      toDOM(ww) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let dw = document.createElement("span");
        return dw.textContent = this.open ? this.config.openText : this.config.closedText, dw.title = ww.state.phrase(this.open ? "Fold line" : "Unfold line"), dw
      }
    }

    function nd() {
      let ww = {
          ...cd,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        dw = new Md(ww, !0),
        xw = new Md(ww, !1),
        sw = vw.j.fromClass(class {
          constructor(ww) {
            this.from = ww.viewport.from, this.markers = this.buildMarkers(ww)
          }
          update(dw) {
            (dw.docChanged || dw.viewportChanged || dw.startState.facet(Jw) != dw.state.facet(Jw) || dw.startState.field(Kd, !1) != dw.state.field(Kd, !1) || Yw(dw.startState) != Yw(dw.state) || ww.foldingChanged(dw)) && (this.markers = this.buildMarkers(dw.view))
          }
          buildMarkers(ww) {
            let sw = new ow.u;
            for (let Kw of ww.viewportLineBlocks) {
              let ow = vd(ww.state, Kw.from, Kw.to) ? xw : gw(ww.state, Kw.from, Kw.to) ? dw : null;
              ow && sw.add(Kw.from, Kw.from, ow)
            }
            return sw.finish()
          }
        }),
        {
          domEventHandlers: Kw
        } = ww;
      return [sw, (0, vw.D)({
        class: "cm-foldGutter",
        markers(ww) {
          var dw;
          return (null === (dw = ww.plugin(sw)) || void 0 === dw ? void 0 : dw.markers) || ow.x.empty
        },
        initialSpacer: () => new Md(ww, !1),
        domEventHandlers: {
          ...Kw,
          click: (ww, dw, xw) => {
            if (Kw.click && Kw.click(ww, dw, xw)) return !0;
            let sw = vd(ww.state, dw.from, dw.to);
            if (sw) return ww.dispatch({
              effects: xd.of(sw)
            }), !0;
            let ow = gw(ww.state, dw.from, dw.to);
            return !!ow && (ww.dispatch({
              effects: dd.of(ow)
            }), !0)
          }
        }
      }), md()]
    }
    const Vd = vw.g.baseTheme({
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
    class Id {
      constructor(ww, dw) {
        let xw;

        function sw(ww) {
          let dw = Ww.c.newName();
          return (xw || (xw = Object.create(null)))["." + dw] = ww, dw
        }
        this.specs = ww;
        const Kw = "string" == typeof dw.all ? dw.all : dw.all ? sw(dw.all) : void 0,
          ow = dw.scope;
        this.scope = ow instanceof bw ? ww => ww.prop(Sw) == ow.data : ow ? ww => ww == ow : void 0, this.style = (0, Ow.h)(ww.map((ww => ({
          tag: ww.tag,
          class: ww.class || sw(Object.assign({}, ww, {
            tag: null
          }))
        }))), {
          all: Kw
        }).style, this.module = xw ? new Ww.c(xw) : null, this.themeType = dw.themeType
      }
      static define(ww, dw) {
        return new Id(ww, dw || {})
      }
    }
    const Nd = ow.m.define(),
      Pd = ow.m.define({
        combine: ww => ww.length ? [ww[0]] : null
      });

    function yd(ww) {
      let dw = ww.facet(Nd);
      return dw.length ? dw : ww.facet(Pd)
    }

    function Ed(ww, dw) {
      let xw, sw = [Jd];
      return ww instanceof Id && (ww.module && sw.push(vw.g.styleModule.of(ww.module)), xw = ww.themeType), (null === dw || void 0 === dw ? void 0 : dw.fallback) ? sw.push(Pd.of(ww)) : xw ? sw.push(Nd.computeN([vw.g.darkTheme], (dw => dw.facet(vw.g.darkTheme) == ("dark" == xw) ? [ww] : []))) : sw.push(Nd.of(ww)), sw
    }
    class fd {
      constructor(ww) {
        this.markCache = Object.create(null), this.tree = Yw(ww.state), this.Nd = this.buildDeco(ww, yd(ww.state)), this.decoratedTo = ww.viewport.to
      }
      update(ww) {
        let dw = Yw(ww.state),
          xw = yd(ww.state),
          sw = xw != yd(ww.startState),
          {
            viewport: Kw
          } = ww.view,
          ow = ww.changes.mapPos(this.decoratedTo, 1);
        dw.length < Kw.to && !sw && dw.type == this.tree.type && ow >= Kw.to ? (this.Nd = this.Nd.map(ww.changes), this.decoratedTo = ow) : (dw != this.tree || ww.viewportChanged || sw) && (this.tree = dw, this.Nd = this.buildDeco(ww.view, xw), this.decoratedTo = Kw.to)
      }
      buildDeco(ww, dw) {
        if (!dw || !this.tree.length) return vw.d.none;
        let xw = new ow.u;
        for (let {
            from: sw,
            to: Kw
          }
          of ww.Sxw)(0, Ow.b)(this.tree, dw, ((ww, dw, sw) => {
          xw.add(ww, dw, this.markCache[sw] || (this.markCache[sw] = vw.d.mark({
            class: sw
          })))
        }), sw, Kw);
        return xw.finish()
      }
    }
    const Jd = ow.r.high(vw.j.fromClass(fd, {
        Nd: ww => ww.Nd
      })),
      pd = Id.define([{
        tag: Ow.l.meta,
        color: "#404740"
      }, {
        tag: Ow.l.link,
        textDecoration: "underline"
      }, {
        tag: Ow.l.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: Ow.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: Ow.l.strong,
        fontWeight: "bold"
      }, {
        tag: Ow.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Ow.l.keyword,
        color: "#708"
      }, {
        tag: [Ow.l.atom, Ow.l.bool, Ow.l.url, Ow.l.contentSeparator, Ow.l.labelName],
        color: "#219"
      }, {
        tag: [Ow.l.literal, Ow.l.inserted],
        color: "#164"
      }, {
        tag: [Ow.l.string, Ow.l.deleted],
        color: "#a11"
      }, {
        tag: [Ow.l.regexp, Ow.l.escape, Ow.l.special(Ow.l.string)],
        color: "#e40"
      }, {
        tag: Ow.l.definition(Ow.l.variableName),
        color: "#00f"
      }, {
        tag: Ow.l.local(Ow.l.variableName),
        color: "#30a"
      }, {
        tag: [Ow.l.typeName, Ow.l.namespace],
        color: "#085"
      }, {
        tag: Ow.l.className,
        color: "#167"
      }, {
        tag: [Ow.l.special(Ow.l.variableName), Ow.l.macroName],
        color: "#256"
      }, {
        tag: Ow.l.definition(Ow.l.propertyName),
        color: "#00c"
      }, {
        tag: Ow.l.comment,
        color: "#940"
      }, {
        tag: Ow.l.invalid,
        color: "#f00"
      }]),
      Td = vw.g.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      Ud = 1e4,
      Ad = "()[]{}",
      jd = ow.m.define({
        combine: ww => (0, ow.Q)(ww, {
          afterCursor: !0,
          brackets: Ad,
          maxScanDistance: Ud,
          renderMatch: ud
        })
      }),
      hd = vw.d.mark({
        class: "cm-matchingBracket"
      }),
      qd = vw.d.mark({
        class: "cm-nonmatchingBracket"
      });

    function ud(ww) {
      let dw = [],
        xw = ww.matched ? hd : qd;
      return dw.push(xw.range(ww.start.from, ww.start.to)), ww.end && dw.push(xw.range(ww.end.from, ww.end.to)), dw
    }

    function rd(ww) {
      let dw = [],
        xw = ww.facet(jd);
      for (let sw of ww.selection.Fb) {
        if (!sw.empty) continue;
        let Kw = ed(ww, sw.head, -1, xw) || sw.head > 0 && ed(ww, sw.head - 1, 1, xw) || xw.afterCursor && (ed(ww, sw.head, 1, xw) || sw.head < ww.doc.length && ed(ww, sw.head + 1, -1, xw));
        Kw && (dw = dw.concat(xw.renderMatch(Kw, ww)))
      }
      return vw.d.set(dw, !0)
    }
    const ld = [vw.j.fromClass(class {
      constructor(ww) {
        this.paused = !1, this.Nd = rd(ww.state)
      }
      update(ww) {
        (ww.docChanged || ww.selectionSet || this.paused) && (ww.view.composing ? (this.Nd = this.Nd.map(ww.changes), this.paused = !0) : (this.Nd = rd(ww.state), this.paused = !1))
      }
    }, {
      Nd: ww => ww.Nd
    }), Td];

    function kd() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [jd.of(ww), ld]
    }
    const Qd = new Kw.g;

    function Rd(ww, dw, xw) {
      let sw = ww.prop(dw < 0 ? Kw.g.openedBy : Kw.g.closedBy);
      if (sw) return sw;
      if (1 == ww.name.length) {
        let sw = xw.indexOf(ww.name);
        if (sw > -1 && sw % 2 == (dw < 0 ? 1 : 0)) return [xw[sw + dw]]
      }
      return null
    }

    function zd(ww) {
      let dw = ww.type.prop(Qd);
      return dw ? dw(ww.node) : ww
    }

    function ed(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        Kw = sw.maxScanDistance || Ud,
        ow = sw.brackets || Ad,
        vw = Yw(ww),
        Ow = vw.resolveInner(dw, xw);
      for (let Ww = Ow; Ww; Ww = Ww.parent) {
        let sw = Rd(Ww.type, xw, ow);
        if (sw && Ww.from < Ww.to) {
          let Kw = zd(Ww);
          if (Kw && (xw > 0 ? dw >= Kw.from && dw < Kw.to : dw > Kw.from && dw <= Kw.to)) return Gd(ww, dw, xw, Ww, Kw, sw, ow)
        }
      }
      return function(ww, dw, xw, sw, Kw, ow, vw) {
        if (xw < 0 ? !dw : dw == ww.doc.length) return null;
        let Ow = xw < 0 ? ww.sliceDoc(dw - 1, dw) : ww.sliceDoc(dw, dw + 1),
          Ww = vw.indexOf(Ow);
        if (Ww < 0 || Ww % 2 == 0 != xw > 0) return null;
        let Sw = {
            from: xw < 0 ? dw - 1 : dw,
            to: xw > 0 ? dw + 1 : dw
          },
          Cw = ww.doc.iterRange(dw, xw > 0 ? ww.doc.length : 0),
          Hw = 0;
        for (let bw = 0; !Cw.next().done && bw <= ow;) {
          let ww = Cw.value;
          xw < 0 && (bw += ww.length);
          let ow = dw + bw * xw;
          for (let dw = xw > 0 ? 0 : ww.length - 1, Ow = xw > 0 ? ww.length : -1; dw != Ow; dw += xw) {
            let Ow = vw.indexOf(ww[dw]);
            if (!(Ow < 0 || sw.resolveInner(ow + dw, 1).type != Kw))
              if (Ow % 2 == 0 == xw > 0) Hw++;
              else {
                if (1 == Hw) return {
                  start: Sw,
                  end: {
                    from: ow + dw,
                    to: ow + dw + 1
                  },
                  matched: Ow >> 1 == Ww >> 1
                };
                Hw--
              }
          }
          xw > 0 && (bw += ww.length)
        }
        return Cw.done ? {
          start: Sw,
          matched: !1
        } : null
      }(ww, dw, xw, vw, Ow.type, Kw, ow)
    }

    function Gd(ww, dw, xw, sw, Kw, ow, vw) {
      let Ow = sw.parent,
        Ww = {
          from: Kw.from,
          to: Kw.to
        },
        Sw = 0,
        Cw = null === Ow || void 0 === Ow ? void 0 : Ow.cursor();
      if (Cw && (xw < 0 ? Cw.childBefore(sw.from) : Cw.childAfter(sw.to)))
        do {
          if (xw < 0 ? Cw.to <= sw.from : Cw.from >= sw.to) {
            if (0 == Sw && ow.indexOf(Cw.type.name) > -1 && Cw.from < Cw.to) {
              let ww = zd(Cw);
              return {
                start: Ww,
                end: ww ? {
                  from: ww.from,
                  to: ww.to
                } : void 0,
                matched: !0
              }
            }
            if (Rd(Cw.type, xw, vw)) Sw++;
            else if (Rd(Cw.type, -xw, vw)) {
              if (0 == Sw) {
                let ww = zd(Cw);
                return {
                  start: Ww,
                  end: ww && ww.from < ww.to ? {
                    from: ww.from,
                    to: ww.to
                  } : void 0,
                  matched: !1
                }
              }
              Sw--
            }
          }
        } while (xw < 0 ? Cw.prevSibling() : Cw.nextSibling());
      return {
        start: Ww,
        matched: !1
      }
    }
    const Fd = Object.create(null),
      Zd = [Kw.l.none],
      Xd = [],
      Bd = Object.create(null),
      Ld = Object.create(null);
    for (let [dx, xx] of [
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
      ]) Ld[dx] = wx(Fd, xx);

    function gd(ww, dw) {
      Xd.indexOf(ww) > -1 || (Xd.push(ww), console.warn(dw))
    }

    function wx(ww, dw) {
      let xw = [];
      for (let Kw of dw.split(" ")) {
        let dw = [];
        for (let xw of Kw.split(".")) {
          let sw = ww[xw] || Ow.l[xw];
          sw ? "function" == typeof sw ? dw.length ? dw = dw.map(sw) : gd(xw, `Modifier ${xw} used at start of tag`) : dw.length ? gd(xw, `Tag ${xw} used as modifier`) : dw = Array.isArray(sw) ? sw : [sw] : gd(xw, `Unknown highlighting tag ${xw}`)
        }
        for (let ww of dw) xw.push(ww)
      }
      if (!xw.length) return 0;
      let sw = dw.replace(/ /g, "_"),
        ow = sw + " " + xw.map((ww => ww.id)),
        vw = Bd[ow];
      if (vw) return vw.id;
      let Ww = Bd[ow] = Kw.l.define({
        id: Zd.length,
        name: sw,
        props: [(0, Ow.f)({
          [sw]: xw
        })]
      });
      return Zd.push(Ww), Ww.id
    }
    vw.f.RTL, vw.f.LTR
  },
  55188: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Vw,
      e: () => yw
    });
    var sw = xw(55142),
      Kw = xw(55133),
      ow = xw(55150);
    class vw {
      constructor(ww, dw, xw) {
        this.from = ww, this.to = dw, this.diagnostic = xw
      }
    }
    class Ow {
      constructor(ww, dw, xw) {
        this.diagnostics = ww, this.panel = dw, this.selected = xw
      }
      static init(ww, dw, xw) {
        let ow = xw.facet(Nw).markerFilter;
        ow && (ww = ow(ww, xw));
        let vw = ww.slice().sort(((ww, dw) => ww.from - dw.from || ww.to - dw.to)),
          Sw = new Kw.u,
          Cw = [],
          Hw = 0,
          bw = xw.doc.iter(),
          mw = 0,
          Dw = xw.doc.length;
        for (let Kw = 0;;) {
          let ww, dw, xw = Kw == vw.length ? null : vw[Kw];
          if (!xw && !Cw.length) break;
          if (Cw.length) ww = Hw, dw = Cw.reduce(((ww, dw) => Math.min(ww, dw.to)), xw && xw.from > ww ? xw.from : 1e8);
          else {
            if (ww = xw.from, ww > Dw) break;
            dw = xw.to, Cw.push(xw), Kw++
          }
          for (; Kw < vw.length;) {
            let xw = vw[Kw];
            if (xw.from != ww || !(xw.to > xw.from || xw.to == ww)) {
              dw = Math.min(xw.from, dw);
              break
            }
            Cw.push(xw), Kw++, dw = Math.min(xw.to, dw)
          }
          dw = Math.min(dw, Dw);
          let ow = !1;
          if (Cw.some((xw => xw.from == ww && (xw.to == dw || dw == Dw))) && (ow = ww == dw, !ow && dw - ww < 10)) {
            let xw = ww - (mw + bw.value.length);
            xw > 0 && (bw.next(xw), mw = ww);
            for (let sw = ww;;) {
              if (sw >= dw) {
                ow = !0;
                break
              }
              if (!bw.lineBreak && mw + bw.value.length > sw) break;
              sw = mw + bw.value.length, mw += bw.value.length, bw.next()
            }
          }
          let Ow = jw(Cw);
          if (ow) Sw.add(ww, ww, sw.d.widget({
            widget: new Jw(Ow),
            diagnostics: Cw.slice()
          }));
          else {
            let xw = Cw.reduce(((ww, dw) => dw.markClass ? ww + " " + dw.markClass : ww), "");
            Sw.add(ww, dw, sw.d.mark({
              class: "cm-lintRange cm-lintRange-" + Ow + xw,
              diagnostics: Cw.slice(),
              inclusiveEnd: Cw.some((ww => ww.to > dw))
            }))
          }
          if (Hw = dw, Hw == Dw) break;
          for (let sw = 0; sw < Cw.length; sw++) Cw[sw].to <= Hw && Cw.splice(sw--, 1)
        }
        let Yw = Sw.finish();
        return new Ow(Yw, dw, Ww(Yw))
      }
    }

    function Ww(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        sw = null;
      return ww.between(xw, 1e9, ((ww, xw, Kw) => {
        let {
          spec: ow
        } = Kw;
        if (!(dw && ow.diagnostics.indexOf(dw) < 0))
          if (sw) {
            if (ow.diagnostics.indexOf(sw.diagnostic) < 0) return !1;
            sw = new vw(sw.from, xw, sw.diagnostic)
          } else sw = new vw(ww, xw, dw || ow.diagnostics[0])
      })), sw
    }

    function Sw(ww, dw) {
      let xw = dw.pos,
        sw = dw.end || xw,
        Kw = ww.state.facet(Nw).hideOn(ww, xw, sw);
      if (null != Kw) return Kw;
      let ow = ww.startState.doc.lineAt(dw.pos);
      return !(!ww.effects.some((ww => ww.is(Hw))) && !ww.changes.touchesRange(ow.from, Math.max(ow.to, sw)))
    }

    function Cw(ww, dw) {
      return ww.field(Dw, !1) ? dw : dw.concat(Kw.B.appendConfig.of(hw))
    }
    const Hw = Kw.B.define(),
      bw = Kw.B.define(),
      mw = Kw.B.define(),
      Dw = Kw.F.define({
        create: () => new Ow(sw.d.none, null, null),
        update(ww, dw) {
          if (dw.docChanged && ww.diagnostics.size) {
            let xw = ww.diagnostics.map(dw.changes),
              sw = null,
              Kw = ww.panel;
            if (ww.selected) {
              let Kw = dw.changes.mapPos(ww.selected.from, 1);
              sw = Ww(xw, ww.selected.diagnostic, Kw) || Ww(xw, null, Kw)
            }!xw.size && Kw && dw.state.facet(Nw).autoPanel && (Kw = null), ww = new Ow(xw, Kw, sw)
          }
          for (let xw of dw.effects)
            if (xw.is(Hw)) {
              let sw = dw.state.facet(Nw).autoPanel ? xw.value.length ? Tw.open : null : ww.panel;
              ww = Ow.init(xw.value, sw, dw.state)
            } else xw.is(bw) ? ww = new Ow(ww.diagnostics, xw.value ? Tw.open : null, ww.selected) : xw.is(mw) && (ww = new Ow(ww.diagnostics, ww.panel, xw.value));
          return ww
        },
        provide: ww => [sw.ib.from(ww, (ww => ww.panel)), sw.g.Nd.from(ww, (ww => ww.diagnostics))]
      });
    const Yw = sw.d.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function tw(ww, dw, xw) {
      let sw, {
          diagnostics: Kw
        } = ww.state.field(Dw),
        ow = -1,
        vw = -1;
      Kw.between(dw - (xw < 0 ? 1 : 0), dw + (xw > 0 ? 1 : 0), ((ww, Kw, Ow) => {
        let {
          spec: Ww
        } = Ow;
        if (dw >= ww && dw <= Kw && (ww == Kw || (dw > ww || xw > 0) && (dw < Kw || xw < 0))) return sw = Ww.diagnostics, ow = ww, vw = Kw, !1
      }));
      let Ow = ww.state.facet(Nw).tooltipFilter;
      return sw && Ow && (sw = Ow(sw, ww.state)), sw ? {
        pos: ow,
        end: vw,
        above: ww.state.doc.lineAt(ow).to < vw,
        create: () => ({
          dom: Mw(ww, sw)
        })
      } : null
    }

    function Mw(ww, dw) {
      return (0, ow.d)("ul", {
        class: "cm-tooltip-lint"
      }, dw.map((dw => fw(ww, dw, !1))))
    }
    const nw = ww => {
        let dw = ww.state.field(Dw, !1);
        return !(!dw || !dw.panel) && (ww.dispatch({
          effects: bw.of(!1)
        }), !0)
      },
      Vw = [{
        key: "Mod-Shift-m",
        run: ww => {
          let dw = ww.state.field(Dw, !1);
          dw && dw.panel || ww.dispatch({
            effects: Cw(ww.state, [bw.of(!0)])
          });
          let xw = (0, sw.y)(ww, Tw.open);
          return xw && xw.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: ww => {
          let dw = ww.state.field(Dw, !1);
          if (!dw) return !1;
          let xw = ww.state.selection.main,
            sw = Ww(dw.diagnostics, null, xw.to + 1);
          return !(!sw && (sw = Ww(dw.diagnostics, null, 0), !sw || sw.from == xw.from && sw.to == xw.to)) && (ww.dispatch({
            selection: {
              anchor: sw.from,
              head: sw.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      Iw = sw.j.fromClass(class {
        constructor(ww) {
          this.view = ww, this.timeout = -1, this.set = !0;
          let {
            delay: dw
          } = ww.state.facet(Nw);
          this.lintTime = Date.now() + dw, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, dw)
        }
        run() {
          clearTimeout(this.timeout);
          let ww = Date.now();
          if (ww < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - ww);
          else {
            this.set = !1;
            let {
              state: ww
            } = this.view, {
              sources: dw
            } = ww.facet(Nw);
            dw.length && function(ww, dw, xw) {
              let sw = [],
                Kw = -1;
              for (let ow of ww) ow.then((xw => {
                sw.push(xw), clearTimeout(Kw), sw.length == ww.length ? dw(sw) : Kw = setTimeout((() => dw(sw)), 200)
              }), xw)
            }(dw.map((ww => Promise.resolve(ww(this.view)))), (dw => {
              this.view.state.doc == ww.doc && this.view.dispatch(function(ww, dw) {
                return {
                  effects: Cw(ww, [Hw.of(dw)])
                }
              }(this.view.state, dw.reduce(((ww, dw) => ww.concat(dw)))))
            }), (ww => {
              (0, sw.Y)(this.view.state, ww)
            }))
          }
        }
        update(ww) {
          let dw = ww.state.facet(Nw);
          (ww.docChanged || dw != ww.startState.facet(Nw) || dw.needsRefresh && dw.needsRefresh(ww)) && (this.lintTime = Date.now() + dw.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, dw.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const Nw = Kw.m.define({
      combine: ww => ({
        sources: ww.map((ww => ww.source)).filter((ww => null != ww)),
        ...(0, Kw.Q)(ww.map((ww => ww.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: Pw,
          tooltipFilter: Pw,
          needsRefresh: (ww, dw) => ww ? dw ? xw => ww(xw) || dw(xw) : ww : dw,
          hideOn: (ww, dw) => ww ? dw ? (xw, sw, Kw) => ww(xw, sw, Kw) || dw(xw, sw, Kw) : ww : dw,
          autoPanel: (ww, dw) => ww || dw
        })
      })
    });

    function Pw(ww, dw) {
      return ww ? dw ? (xw, sw) => dw(ww(xw, sw), sw) : ww : dw
    }

    function yw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [Nw.of({
        source: ww,
        config: dw
      }), Iw, hw]
    }

    function Ew(ww) {
      let dw = [];
      if (ww) ww: for (let {
          name: xw
        }
        of ww) {
        for (let ww = 0; ww < xw.length; ww++) {
          let sw = xw[ww];
          if (/[a-zA-Z]/.test(sw) && !dw.some((ww => ww.toLowerCase() == sw.toLowerCase()))) {
            dw.push(sw);
            continue ww
          }
        }
        dw.push("")
      }
      return dw
    }

    function fw(ww, dw, xw) {
      var sw;
      let Kw = xw ? Ew(dw.actions) : [];
      return (0, ow.d)("li", {
        class: "cm-diagnostic cm-diagnostic-" + dw.severity
      }, (0, ow.d)("span", {
        class: "cm-diagnosticText"
      }, dw.renderMessage ? dw.renderMessage(ww) : dw.message), null === (sw = dw.actions) || void 0 === sw ? void 0 : sw.map(((xw, sw) => {
        let vw = !1,
          Ow = sw => {
            if (sw.preventDefault(), vw) return;
            vw = !0;
            let Kw = Ww(ww.state.field(Dw).diagnostics, dw);
            Kw && xw.apply(ww, Kw.from, Kw.to)
          },
          {
            name: Sw
          } = xw,
          Cw = Kw[sw] ? Sw.indexOf(Kw[sw]) : -1,
          Hw = Cw < 0 ? Sw : [Sw.slice(0, Cw), (0, ow.d)("u", Sw.slice(Cw, Cw + 1)), Sw.slice(Cw + 1)],
          bw = xw.markClass ? " " + xw.markClass : "";
        return (0, ow.d)("button", {
          type: "button",
          class: "cm-diagnosticAction" + bw,
          onclick: Ow,
          onmousedown: Ow,
          "aria-label": ` Action: ${Sw}${Cw<0?"":` (access key "${Kw[sw]})"`}.`
        }, Hw)
      })), dw.source && (0, ow.d)("div", {
        class: "cm-diagnosticSource"
      }, dw.source))
    }
    class Jw extends sw.n {
      constructor(ww) {
        super(), this.sev = ww
      }
      eq(ww) {
        return ww.sev == this.sev
      }
      toDOM() {
        return (0, ow.d)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class pw {
      constructor(ww, dw) {
        this.diagnostic = dw, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = fw(ww, dw, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class Tw {
      constructor(ww) {
        this.view = ww, this.items = [];
        this.list = (0, ow.d)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: dw => {
            if (!(dw.ctrlKey || dw.altKey || dw.metaKey)) {
              if (27 == dw.keyCode) nw(this.view), this.view.focus();
              else if (38 == dw.keyCode || 33 == dw.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == dw.keyCode || 34 == dw.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == dw.keyCode) this.moveSelection(0);
              else if (35 == dw.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == dw.keyCode) this.view.focus();
              else {
                if (!(dw.keyCode >= 65 && dw.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: xw
                  } = this.items[this.selectedIndex], sw = Ew(xw.actions);
                  for (let Kw = 0; Kw < sw.length; Kw++)
                    if (sw[Kw].toUpperCase().charCodeAt(0) == dw.keyCode) {
                      let dw = Ww(this.view.state.field(Dw).diagnostics, xw);
                      dw && xw.actions[Kw].apply(ww, dw.from, dw.to)
                    }
                }
              }
              dw.preventDefault()
            }
          },
          onclick: ww => {
            for (let dw = 0; dw < this.items.length; dw++) this.items[dw].dom.contains(ww.target) && this.moveSelection(dw)
          }
        }), this.dom = (0, ow.d)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, ow.d)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => nw(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let ww = this.view.state.field(Dw).selected;
        if (!ww) return -1;
        for (let dw = 0; dw < this.items.length; dw++)
          if (this.items[dw].diagnostic == ww.diagnostic) return dw;
        return -1
      }
      update() {
        let {
          diagnostics: ww,
          selected: dw
        } = this.view.state.field(Dw), xw = 0, sw = !1, Kw = null, ow = new Set;
        for (ww.between(0, this.view.state.doc.length, ((ww, vw, Ow) => {
            let {
              spec: Ww
            } = Ow;
            for (let Sw of Ww.diagnostics) {
              if (ow.has(Sw)) continue;
              ow.add(Sw);
              let ww, vw = -1;
              for (let dw = xw; dw < this.items.length; dw++)
                if (this.items[dw].diagnostic == Sw) {
                  vw = dw;
                  break
                } vw < 0 ? (ww = new pw(this.view, Sw), this.items.splice(xw, 0, ww), sw = !0) : (ww = this.items[vw], vw > xw && (this.items.splice(xw, vw - xw), sw = !0)), dw && ww.diagnostic == dw.diagnostic ? ww.dom.hasAttribute("aria-selected") || (ww.dom.setAttribute("aria-selected", "true"), Kw = ww) : ww.dom.hasAttribute("aria-selected") && ww.dom.removeAttribute("aria-selected"), xw++
            }
          })); xw < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) sw = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new pw(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), sw = !0), Kw ? (this.list.setAttribute("aria-activedescendant", Kw.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: Kw.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: ww => {
            let {
              sel: dw,
              panel: xw
            } = ww, sw = xw.height / this.list.offsetHeight;
            dw.top < xw.top ? this.list.scrollTop -= (xw.top - dw.top) / sw : dw.bottom > xw.bottom && (this.list.scrollTop += (dw.bottom - xw.bottom) / sw)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), sw && this.sync()
      }
      sync() {
        let ww = this.list.firstChild;

        function dw() {
          let dw = ww;
          ww = dw.nextSibling, dw.remove()
        }
        for (let xw of this.items)
          if (xw.dom.parentNode == this.list) {
            for (; ww != xw.dom;) dw();
            ww = xw.dom.nextSibling
          } else this.list.insertBefore(xw.dom, ww);
        for (; ww;) dw()
      }
      moveSelection(ww) {
        if (this.selectedIndex < 0) return;
        let dw = Ww(this.view.state.field(Dw).diagnostics, this.items[ww].diagnostic);
        dw && this.view.dispatch({
          selection: {
            anchor: dw.from,
            head: dw.to
          },
          scrollIntoView: !0,
          effects: mw.of(dw)
        })
      }
      static open(ww) {
        return new Tw(ww)
      }
    }

    function Uw(ww) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(ww)}</svg>')`
    }

    function iw(ww) {
      return Uw(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${ww}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const aw = sw.g.baseTheme({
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
        backgroundImage: iw("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: iw("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: iw("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: iw("#66d")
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

    function Aw(ww) {
      return "error" == ww ? 4 : "warning" == ww ? 3 : "info" == ww ? 2 : 1
    }

    function jw(ww) {
      let dw = "hint",
        xw = 1;
      for (let sw of ww) {
        let ww = Aw(sw.severity);
        ww > xw && (xw = ww, dw = sw.severity)
      }
      return dw
    }
    sw.h;
    const hw = [Dw, sw.g.Nd.compute([Dw], (ww => {
      let {
        selected: dw,
        panel: xw
      } = ww.field(Dw);
      return dw && xw && dw.from != dw.to ? sw.d.set([Yw.range(dw.from, dw.to)]) : sw.d.none
    })), (0, sw.R)(tw, {
      hideOn: Sw
    }), aw]
  },
  55180: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => gw,
      c: () => Mw,
      d: () => wd
    });
    var sw = xw(55142),
      Kw = xw(55133),
      ow = xw(55150);
    const vw = "function" == typeof String.prototype.normalize ? ww => ww.normalize("NFKD") : ww => ww;
    class Ow {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ww.length,
          Kw = arguments.length > 4 ? arguments[4] : void 0,
          ow = arguments.length > 5 ? arguments[5] : void 0;
        this.test = ow, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = ww.iterRange(xw, sw), this.bufferStart = xw, this.normalize = Kw ? ww => Kw(vw(ww)) : vw, this.query = this.normalize(dw)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, Kw.K)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let ww = this.peek();
          if (ww < 0) return this.done = !0, this;
          let dw = (0, Kw.Z)(ww),
            xw = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, Kw.O)(ww);
          let sw = this.normalize(dw);
          if (sw.length)
            for (let Kw = 0, ow = xw;; Kw++) {
              let ww = sw.charCodeAt(Kw),
                vw = this.match(ww, ow, this.bufferPos + this.bufferStart);
              if (Kw == sw.length - 1) {
                if (vw) return this.value = vw, this;
                break
              }
              ow == xw && Kw < dw.length && dw.charCodeAt(Kw) == ww && ow++
            }
        }
      }
      match(ww, dw, xw) {
        let sw = null;
        for (let Kw = 0; Kw < this.matches.length; Kw += 2) {
          let dw = this.matches[Kw],
            ow = !1;
          this.query.charCodeAt(dw) == ww && (dw == this.query.length - 1 ? sw = {
            from: this.matches[Kw + 1],
            to: xw
          } : (this.matches[Kw]++, ow = !0)), ow || (this.matches.splice(Kw, 2), Kw -= 2)
        }
        return this.query.charCodeAt(0) == ww && (1 == this.query.length ? sw = {
          from: dw,
          to: xw
        } : this.matches.push(1, dw)), sw && this.test && !this.test(sw.from, sw.to, this.buffer, this.bufferStart) && (sw = null), sw
      }
    }
    "undefined" != typeof Symbol && (Ow.prototype[Symbol.iterator] = function() {
      return this
    });
    const Ww = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      Sw = "gm" + (null == /x/.unicode ? "" : "u");
    class Cw {
      constructor(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ww.length;
        if (this.text = ww, this.to = Kw, this.curLine = "", this.done = !1, this.value = Ww, /\\[sWDnr]|\n|\r|\[\^/.test(dw)) return new mw(ww, dw, xw, sw, Kw);
        this.re = new RegExp(dw, Sw + ((null === xw || void 0 === xw ? void 0 : xw.ignoreCase) ? "i" : "")), this.test = null === xw || void 0 === xw ? void 0 : xw.test, this.iter = ww.iter();
        let ow = ww.lineAt(sw);
        this.curLineStart = ow.from, this.matchPos = Dw(ww, sw), this.getLine(this.curLineStart)
      }
      getLine(ww) {
        this.iter.next(ww), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let ww = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = ww;
          let dw = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (dw) {
            let xw = this.curLineStart + dw.index,
              sw = xw + dw[0].length;
            if (this.matchPos = Dw(this.text, sw + (xw == sw ? 1 : 0)), xw == this.curLineStart + this.curLine.length && this.nextLine(), (xw < sw || xw > this.value.to) && (!this.test || this.test(xw, sw, dw))) return this.value = {
              from: xw,
              to: sw,
              match: dw
            }, this;
            ww = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), ww = 0
          }
        }
      }
    }
    const Hw = new WeakMap;
    class bw {
      constructor(ww, dw) {
        this.from = ww, this.text = dw
      }
      get to() {
        return this.from + this.text.length
      }
      static get(ww, dw, xw) {
        let sw = Hw.get(ww);
        if (!sw || sw.from >= xw || sw.to <= dw) {
          let sw = new bw(dw, ww.sliceString(dw, xw));
          return Hw.set(ww, sw), sw
        }
        if (sw.from == dw && sw.to == xw) return sw;
        let {
          text: Kw,
          from: ow
        } = sw;
        return ow > dw && (Kw = ww.sliceString(dw, ow) + Kw, ow = dw), sw.to < xw && (Kw += ww.sliceString(sw.to, xw)), Hw.set(ww, new bw(ow, Kw)), new bw(dw, Kw.slice(dw - ow, xw - ow))
      }
    }
    class mw {
      constructor(ww, dw, xw, sw, Kw) {
        this.text = ww, this.to = Kw, this.done = !1, this.value = Ww, this.matchPos = Dw(ww, sw), this.re = new RegExp(dw, Sw + ((null === xw || void 0 === xw ? void 0 : xw.ignoreCase) ? "i" : "")), this.test = null === xw || void 0 === xw ? void 0 : xw.test, this.flat = bw.get(ww, sw, this.chunkEnd(sw + 5e3))
      }
      chunkEnd(ww) {
        return ww >= this.to ? this.to : this.text.lineAt(ww).to
      }
      next() {
        for (;;) {
          let ww = this.re.lastIndex = this.matchPos - this.flat.from,
            dw = this.re.exec(this.flat.text);
          if (dw && !dw[0] && dw.index == ww && (this.re.lastIndex = ww + 1, dw = this.re.exec(this.flat.text)), dw) {
            let ww = this.flat.from + dw.index,
              xw = ww + dw[0].length;
            if ((this.flat.to >= this.to || dw.index + dw[0].length <= this.flat.text.length - 10) && (!this.test || this.test(ww, xw, dw))) return this.value = {
              from: ww,
              to: xw,
              match: dw
            }, this.matchPos = Dw(this.text, xw + (ww == xw ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = bw.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function Dw(ww, dw) {
      if (dw >= ww.length) return dw;
      let xw, sw = ww.lineAt(dw);
      for (; dw < sw.to && (xw = sw.text.charCodeAt(dw - sw.from)) >= 56320 && xw < 57344;) dw++;
      return dw
    }
    "undefined" != typeof Symbol && (Cw.prototype[Symbol.iterator] = mw.prototype[Symbol.iterator] = function() {
      return this
    });
    const Yw = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      tw = Kw.m.define({
        combine: ww => (0, Kw.Q)(ww, Yw, {
          highlightWordAroundCursor: (ww, dw) => ww || dw,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function Mw(ww) {
      let dw = [Pw, Nw];
      return ww && dw.push(tw.of(ww)), dw
    }
    const nw = sw.d.mark({
        class: "cm-selectionMatch"
      }),
      Vw = sw.d.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function Iw(ww, dw, xw, sw) {
      return (0 == xw || ww(dw.sliceDoc(xw - 1, xw)) != Kw.i.Word) && (sw == dw.doc.length || ww(dw.sliceDoc(sw, sw + 1)) != Kw.i.Word)
    }
    const Nw = sw.j.fromClass(class {
        constructor(ww) {
          this.Nd = this.getDeco(ww)
        }
        update(ww) {
          (ww.selectionSet || ww.docChanged || ww.viewportChanged) && (this.Nd = this.getDeco(ww.view))
        }
        getDeco(ww) {
          let dw = ww.state.facet(tw),
            {
              state: xw
            } = ww,
            ow = xw.selection;
          if (ow.Fb.length > 1) return sw.d.none;
          let vw, Ww = ow.main,
            Sw = null;
          if (Ww.empty) {
            if (!dw.highlightWordAroundCursor) return sw.d.none;
            let ww = xw.wordAt(Ww.head);
            if (!ww) return sw.d.none;
            Sw = xw.charCategorizer(Ww.head), vw = xw.sliceDoc(ww.from, ww.to)
          } else {
            let ww = Ww.to - Ww.from;
            if (ww < dw.minSelectionLength || ww > 200) return sw.d.none;
            if (dw.wholeWords) {
              if (vw = xw.sliceDoc(Ww.from, Ww.to), Sw = xw.charCategorizer(Ww.head), !Iw(Sw, xw, Ww.from, Ww.to) || ! function(ww, dw, xw, sw) {
                  return ww(dw.sliceDoc(xw, xw + 1)) == Kw.i.Word && ww(dw.sliceDoc(sw - 1, sw)) == Kw.i.Word
                }(Sw, xw, Ww.from, Ww.to)) return sw.d.none
            } else if (vw = xw.sliceDoc(Ww.from, Ww.to), !vw) return sw.d.none
          }
          let Cw = [];
          for (let Kw of ww.Sxw) {
            let ww = new Ow(xw.doc, vw, Kw.from, Kw.to);
            for (; !ww.next().done;) {
              let {
                from: Kw,
                to: ow
              } = ww.value;
              if ((!Sw || Iw(Sw, xw, Kw, ow)) && (Ww.empty && Kw <= Ww.from && ow >= Ww.to ? Cw.push(Vw.range(Kw, ow)) : (Kw >= Ww.to || ow <= Ww.from) && Cw.push(nw.range(Kw, ow)), Cw.length > dw.maxMatches)) return sw.d.none
            }
          }
          return sw.d.set(Cw)
        }
      }, {
        Nd: ww => ww.Nd
      }),
      Pw = sw.g.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const yw = Kw.m.define({
      combine: ww => (0, Kw.Q)(ww, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: ww => new dd(ww),
        scrollToMatch: ww => sw.g.scrollIntoView(ww)
      })
    });
    class Ew {
      constructor(ww) {
        this.search = ww.search, this.caseSensitive = !!ww.caseSensitive, this.literal = !!ww.literal, this.regexp = !!ww.regexp, this.replace = ww.replace || "", this.valid = !!this.search && (!this.regexp || function(ww) {
          try {
            return new RegExp(ww, Sw), !0
          } catch (dw) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!ww.wholeWord, this.test = ww.test
      }
      unquote(ww) {
        return this.literal ? ww : ww.replace(/\\([nrt\\])/g, ((ww, dw) => "n" == dw ? "\n" : "r" == dw ? "\r" : "t" == dw ? "\t" : "\\"))
      }
      eq(ww) {
        return this.search == ww.search && this.replace == ww.replace && this.caseSensitive == ww.caseSensitive && this.regexp == ww.regexp && this.wholeWord == ww.wholeWord && this.test == ww.test
      }
      create() {
        return this.regexp ? new aw(this) : new pw(this)
      }
      getCursor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xw = arguments.length > 2 ? arguments[2] : void 0,
          sw = ww.doc ? ww : Kw.l.create({
            doc: ww
          });
        return null == xw && (xw = sw.doc.length), this.regexp ? Tw(this, sw, dw, xw) : Jw(this, sw, dw, xw)
      }
    }
    class fw {
      constructor(ww) {
        this.spec = ww
      }
    }

    function Jw(ww, dw, xw, sw) {
      let ow;
      var vw, Ww;
      return ww.wholeWord && (vw = dw.doc, Ww = dw.charCategorizer(dw.selection.main.head), ow = (ww, dw, xw, sw) => ((sw > ww || sw + xw.length < dw) && (sw = Math.max(0, ww - 2), xw = vw.sliceString(sw, Math.min(vw.length, dw + 2))), (Ww(Uw(xw, ww - sw)) != Kw.i.Word || Ww(iw(xw, ww - sw)) != Kw.i.Word) && (Ww(iw(xw, dw - sw)) != Kw.i.Word || Ww(Uw(xw, dw - sw)) != Kw.i.Word))), ww.test && (ow = function(ww, dw, xw) {
        return (sw, Kw, ow, vw) => {
          if (xw && !xw(sw, Kw, ow, vw)) return !1;
          let Ow = sw >= vw && Kw <= vw + ow.length ? ow.slice(sw - vw, Kw - vw) : dw.doc.sliceString(sw, Kw);
          return ww(Ow, dw, sw, Kw)
        }
      }(ww.test, dw, ow)), new Ow(dw.doc, ww.unquoted, xw, sw, ww.caseSensitive ? void 0 : ww => ww.toLowerCase(), ow)
    }
    class pw extends fw {
      constructor(ww) {
        super(ww)
      }
      nextMatch(ww, dw, xw) {
        let sw = Jw(this.spec, ww, xw, ww.doc.length).nextOverlapping();
        if (sw.done) {
          let xw = Math.min(ww.doc.length, dw + this.spec.unquoted.length);
          sw = Jw(this.spec, ww, 0, xw).nextOverlapping()
        }
        return sw.done || sw.value.from == dw && sw.value.to == xw ? null : sw.value
      }
      prevMatchInRange(ww, dw, xw) {
        for (let sw = xw;;) {
          let xw = Math.max(dw, sw - 1e4 - this.spec.unquoted.length),
            Kw = Jw(this.spec, ww, xw, sw),
            ow = null;
          for (; !Kw.nextOverlapping().done;) ow = Kw.value;
          if (ow) return ow;
          if (xw == dw) return null;
          sw -= 1e4
        }
      }
      prevMatch(ww, dw, xw) {
        let sw = this.prevMatchInRange(ww, 0, dw);
        return sw || (sw = this.prevMatchInRange(ww, Math.max(0, xw - this.spec.unquoted.length), ww.doc.length)), !sw || sw.from == dw && sw.to == xw ? null : sw
      }
      getReplacement(ww) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(ww, dw) {
        let xw = Jw(this.spec, ww, 0, ww.doc.length),
          sw = [];
        for (; !xw.next().done;) {
          if (sw.length >= dw) return null;
          sw.push(xw.value)
        }
        return sw
      }
      highlight(ww, dw, xw, sw) {
        let Kw = Jw(this.spec, ww, Math.max(0, dw - this.spec.unquoted.length), Math.min(xw + this.spec.unquoted.length, ww.doc.length));
        for (; !Kw.next().done;) sw(Kw.value.from, Kw.value.to)
      }
    }

    function Tw(ww, dw, xw, sw) {
      let ow;
      var vw;
      return ww.wholeWord && (vw = dw.charCategorizer(dw.selection.main.head), ow = (ww, dw, xw) => !xw[0].length || (vw(Uw(xw.input, xw.index)) != Kw.i.Word || vw(iw(xw.input, xw.index)) != Kw.i.Word) && (vw(iw(xw.input, xw.index + xw[0].length)) != Kw.i.Word || vw(Uw(xw.input, xw.index + xw[0].length)) != Kw.i.Word)), ww.test && (ow = function(ww, dw, xw) {
        return (sw, Kw, ow) => (!xw || xw(sw, Kw, ow)) && ww(ow[0], dw, sw, Kw)
      }(ww.test, dw, ow)), new Cw(dw.doc, ww.search, {
        ignoreCase: !ww.caseSensitive,
        test: ow
      }, xw, sw)
    }

    function Uw(ww, dw) {
      return ww.slice((0, Kw.V)(ww, dw, !1), dw)
    }

    function iw(ww, dw) {
      return ww.slice(dw, (0, Kw.V)(ww, dw))
    }
    class aw extends fw {
      nextMatch(ww, dw, xw) {
        let sw = Tw(this.spec, ww, xw, ww.doc.length).next();
        return sw.done && (sw = Tw(this.spec, ww, 0, dw).next()), sw.done ? null : sw.value
      }
      prevMatchInRange(ww, dw, xw) {
        for (let sw = 1;; sw++) {
          let Kw = Math.max(dw, xw - 1e4 * sw),
            ow = Tw(this.spec, ww, Kw, xw),
            vw = null;
          for (; !ow.next().done;) vw = ow.value;
          if (vw && (Kw == dw || vw.from > Kw + 10)) return vw;
          if (Kw == dw) return null
        }
      }
      prevMatch(ww, dw, xw) {
        return this.prevMatchInRange(ww, 0, dw) || this.prevMatchInRange(ww, xw, ww.doc.length)
      }
      getReplacement(ww) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((dw, xw) => {
          if ("&" == xw) return ww.match[0];
          if ("$" == xw) return "$";
          for (let sw = xw.length; sw > 0; sw--) {
            let dw = +xw.slice(0, sw);
            if (dw > 0 && dw < ww.match.length) return ww.match[dw] + xw.slice(sw)
          }
          return dw
        }))
      }
      matchAll(ww, dw) {
        let xw = Tw(this.spec, ww, 0, ww.doc.length),
          sw = [];
        for (; !xw.next().done;) {
          if (sw.length >= dw) return null;
          sw.push(xw.value)
        }
        return sw
      }
      highlight(ww, dw, xw, sw) {
        let Kw = Tw(this.spec, ww, Math.max(0, dw - 250), Math.min(xw + 250, ww.doc.length));
        for (; !Kw.next().done;) sw(Kw.value.from, Kw.value.to)
      }
    }
    const Aw = Kw.B.define(),
      jw = Kw.B.define(),
      hw = Kw.F.define({
        create: ww => new qw(Zw(ww).create(), null),
        update(ww, dw) {
          for (let xw of dw.effects) xw.is(Aw) ? ww = new qw(xw.value.create(), ww.panel) : xw.is(jw) && (ww = new qw(ww.query, xw.value ? Fw : null));
          return ww
        },
        provide: ww => sw.ib.from(ww, (ww => ww.panel))
      });
    class qw {
      constructor(ww, dw) {
        this.query = ww, this.panel = dw
      }
    }
    const uw = sw.d.mark({
        class: "cm-searchMatch"
      }),
      rw = sw.d.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      lw = sw.j.fromClass(class {
        constructor(ww) {
          this.view = ww, this.Nd = this.highlight(ww.state.field(hw))
        }
        update(ww) {
          let dw = ww.state.field(hw);
          (dw != ww.startState.field(hw) || ww.docChanged || ww.selectionSet || ww.viewportChanged) && (this.Nd = this.highlight(dw))
        }
        highlight(ww) {
          let {
            query: dw,
            panel: xw
          } = ww;
          if (!xw || !dw.spec.valid) return sw.d.none;
          let {
            view: ow
          } = this, vw = new Kw.u;
          for (let sw = 0, Kw = ow.Sxw, Ow = Kw.length; sw < Ow; sw++) {
            let {
              from: ww,
              to: xw
            } = Kw[sw];
            for (; sw < Ow - 1 && xw > Kw[sw + 1].from - 500;) xw = Kw[++sw].to;
            dw.highlight(ow.state, ww, xw, ((ww, dw) => {
              let xw = ow.state.selection.Fb.some((xw => xw.from == ww && xw.to == dw));
              vw.add(ww, dw, xw ? rw : uw)
            }))
          }
          return vw.finish()
        }
      }, {
        Nd: ww => ww.Nd
      });

    function kw(ww) {
      return dw => {
        let xw = dw.state.field(hw, !1);
        return xw && xw.query.spec.valid ? ww(dw, xw) : Lw(dw)
      }
    }
    const Qw = kw(((ww, dw) => {
        let {
          query: xw
        } = dw, {
          to: sw
        } = ww.state.selection.main, ow = xw.nextMatch(ww.state, sw, sw);
        if (!ow) return !1;
        let vw = Kw.k.single(ow.from, ow.to),
          Ow = ww.state.facet(yw);
        return ww.dispatch({
          selection: vw,
          effects: [od(ww, ow), Ow.scrollToMatch(vw.main, ww)],
          userEvent: "select.search"
        }), Bw(ww), !0
      })),
      Rw = kw(((ww, dw) => {
        let {
          query: xw
        } = dw, {
          state: sw
        } = ww, {
          from: ow
        } = sw.selection.main, vw = xw.prevMatch(sw, ow, ow);
        if (!vw) return !1;
        let Ow = Kw.k.single(vw.from, vw.to),
          Ww = ww.state.facet(yw);
        return ww.dispatch({
          selection: Ow,
          effects: [od(ww, vw), Ww.scrollToMatch(Ow.main, ww)],
          userEvent: "select.search"
        }), Bw(ww), !0
      })),
      zw = kw(((ww, dw) => {
        let {
          query: xw
        } = dw, sw = xw.matchAll(ww.state, 1e3);
        return !(!sw || !sw.length) && (ww.dispatch({
          selection: Kw.k.create(sw.map((ww => Kw.k.range(ww.from, ww.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      ew = kw(((ww, dw) => {
        let {
          query: xw
        } = dw, {
          state: ow
        } = ww, {
          from: vw,
          to: Ow
        } = ow.selection.main;
        if (ow.readOnly) return !1;
        let Ww = xw.nextMatch(ow, vw, vw);
        if (!Ww) return !1;
        let Sw, Cw, Hw = Ww,
          bw = [],
          mw = [];
        Hw.from == vw && Hw.to == Ow && (Cw = ow.toText(xw.getReplacement(Hw)), bw.push({
          from: Hw.from,
          to: Hw.to,
          insert: Cw
        }), Hw = xw.nextMatch(ow, Hw.from, Hw.to), mw.push(sw.g.announce.of(ow.phrase("replaced match on line $", ow.doc.lineAt(vw).number) + ".")));
        let Dw = ww.state.changes(bw);
        return Hw && (Sw = Kw.k.single(Hw.from, Hw.to).map(Dw), mw.push(od(ww, Hw)), mw.push(ow.facet(yw).scrollToMatch(Sw.main, ww))), ww.dispatch({
          changes: Dw,
          selection: Sw,
          effects: mw,
          userEvent: "input.replace"
        }), !0
      })),
      Gw = kw(((ww, dw) => {
        let {
          query: xw
        } = dw;
        if (ww.state.readOnly) return !1;
        let Kw = xw.matchAll(ww.state, 1e9).map((ww => {
          let {
            from: dw,
            to: sw
          } = ww;
          return {
            from: dw,
            to: sw,
            insert: xw.getReplacement(ww)
          }
        }));
        if (!Kw.length) return !1;
        let ow = ww.state.phrase("replaced $ matches", Kw.length) + ".";
        return ww.dispatch({
          changes: Kw,
          effects: sw.g.announce.of(ow),
          userEvent: "input.replace.all"
        }), !0
      }));

    function Fw(ww) {
      return ww.state.facet(yw).createPanel(ww)
    }

    function Zw(ww, dw) {
      var xw, sw, Kw, ow, vw;
      let Ow = ww.selection.main,
        Ww = Ow.empty || Ow.to > Ow.from + 100 ? "" : ww.sliceDoc(Ow.from, Ow.to);
      if (dw && !Ww) return dw;
      let Sw = ww.facet(yw);
      return new Ew({
        search: (null !== (xw = null === dw || void 0 === dw ? void 0 : dw.literal) && void 0 !== xw ? xw : Sw.literal) ? Ww : Ww.replace(/\n/g, "\\n"),
        caseSensitive: null !== (sw = null === dw || void 0 === dw ? void 0 : dw.caseSensitive) && void 0 !== sw ? sw : Sw.caseSensitive,
        literal: null !== (Kw = null === dw || void 0 === dw ? void 0 : dw.literal) && void 0 !== Kw ? Kw : Sw.literal,
        regexp: null !== (ow = null === dw || void 0 === dw ? void 0 : dw.regexp) && void 0 !== ow ? ow : Sw.regexp,
        wholeWord: null !== (vw = null === dw || void 0 === dw ? void 0 : dw.wholeWord) && void 0 !== vw ? vw : Sw.wholeWord
      })
    }

    function Xw(ww) {
      let dw = (0, sw.y)(ww, Fw);
      return dw && dw.dom.querySelector("[main-field]")
    }

    function Bw(ww) {
      let dw = Xw(ww);
      dw && dw == ww.root.activeElement && dw.select()
    }
    const Lw = ww => {
        let dw = ww.state.field(hw, !1);
        if (dw && dw.panel) {
          let xw = Xw(ww);
          if (xw && xw != ww.root.activeElement) {
            let sw = Zw(ww.state, dw.query.spec);
            sw.valid && ww.dispatch({
              effects: Aw.of(sw)
            }), xw.focus(), xw.select()
          }
        } else ww.dispatch({
          effects: [jw.of(!0), dw ? Aw.of(Zw(ww.state, dw.query.spec)) : Kw.B.appendConfig.of(Od)]
        });
        return !0
      },
      gw = ww => {
        let dw = ww.state.field(hw, !1);
        if (!dw || !dw.panel) return !1;
        let xw = (0, sw.y)(ww, Fw);
        return xw && xw.dom.contains(ww.root.activeElement) && ww.focus(), ww.dispatch({
          effects: jw.of(!1)
        }), !0
      },
      wd = [{
        key: "Mod-f",
        run: Lw,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: Qw,
        shift: Rw,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: Qw,
        shift: Rw,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: gw,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: ww => {
          let {
            state: dw,
            dispatch: xw
          } = ww, sw = dw.selection;
          if (sw.Fb.length > 1 || sw.main.empty) return !1;
          let {
            from: ow,
            to: vw
          } = sw.main, Ww = [], Sw = 0;
          for (let Cw = new Ow(dw.doc, dw.sliceDoc(ow, vw)); !Cw.next().done;) {
            if (Ww.length > 1e3) return !1;
            Cw.value.from == ow && (Sw = Ww.length), Ww.push(Kw.k.range(Cw.value.from, Cw.value.to))
          }
          return xw(dw.update({
            selection: Kw.k.create(Ww, Sw),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: ww => {
          let {
            state: dw
          } = ww, xw = String(dw.doc.lineAt(ww.state.selection.main.head).number), {
            close: ow,
            result: vw
          } = (0, sw.fb)(ww, {
            label: dw.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: xw
            },
            focus: !0,
            submitLabel: dw.phrase("go")
          });
          return vw.then((xw => {
            let vw = xw && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(xw.elements.line.value);
            if (!vw) return void ww.dispatch({
              effects: ow
            });
            let Ow = dw.doc.lineAt(dw.selection.main.head),
              [, Ww, Sw, Cw, Hw] = vw,
              bw = Cw ? +Cw.slice(1) : 0,
              mw = Sw ? +Sw : Ow.number;
            if (Sw && Hw) {
              let ww = mw / 100;
              Ww && (ww = ww * ("-" == Ww ? -1 : 1) + Ow.number / dw.doc.lines), mw = Math.round(dw.doc.lines * ww)
            } else Sw && Ww && (mw = mw * ("-" == Ww ? -1 : 1) + Ow.number);
            let Dw = dw.doc.line(Math.max(1, Math.min(dw.doc.lines, mw))),
              Yw = Kw.k.cursor(Dw.from + Math.max(0, Math.min(bw, Dw.length)));
            ww.dispatch({
              effects: [ow, sw.g.scrollIntoView(Yw.from, {
                y: "center"
              })],
              selection: Yw
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: ww => {
          let {
            state: dw,
            dispatch: xw
          } = ww, {
            Fb: ow
          } = dw.selection;
          if (ow.some((ww => ww.from === ww.to))) return (ww => {
            let {
              state: dw,
              dispatch: xw
            } = ww, {
              selection: sw
            } = dw, ow = Kw.k.create(sw.Fb.map((ww => dw.wordAt(ww.head) || Kw.k.cursor(ww.head))), sw.mainIndex);
            return !ow.eq(sw) && (xw(dw.update({
              selection: ow
            })), !0)
          })({
            state: dw,
            dispatch: xw
          });
          let vw = dw.sliceDoc(ow[0].from, ow[0].to);
          if (dw.selection.Fb.some((ww => dw.sliceDoc(ww.from, ww.to) != vw))) return !1;
          let Ww = function(ww, dw) {
            let {
              main: xw,
              Fb: sw
            } = ww.selection, Kw = ww.wordAt(xw.head), ow = Kw && Kw.from == xw.from && Kw.to == xw.to;
            for (let vw = !1, Ww = new Ow(ww.doc, dw, sw[sw.length - 1].to);;) {
              if (Ww.next(), !Ww.done) {
                if (vw && sw.some((ww => ww.from == Ww.value.from))) continue;
                if (ow) {
                  let dw = ww.wordAt(Ww.value.from);
                  if (!dw || dw.from != Ww.value.from || dw.to != Ww.value.to) continue
                }
                return Ww.value
              }
              if (vw) return null;
              Ww = new Ow(ww.doc, dw, 0, Math.max(0, sw[sw.length - 1].from - 1)), vw = !0
            }
          }(dw, vw);
          return !!Ww && (xw(dw.update({
            selection: dw.selection.addRange(Kw.k.range(Ww.from, Ww.to), !1),
            effects: sw.g.scrollIntoView(Ww.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class dd {
      constructor(ww) {
        this.view = ww;
        let dw = this.query = ww.state.field(hw).query.spec;

        function xw(ww, dw, xw) {
          return (0, ow.d)("button", {
            class: "cm-button",
            name: ww,
            onclick: dw,
            type: "button"
          }, xw)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, ow.d)("input", {
          value: dw.search,
          placeholder: xd(ww, "Find"),
          "aria-label": xd(ww, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, ow.d)("input", {
          value: dw.replace,
          placeholder: xd(ww, "Replace"),
          "aria-label": xd(ww, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, ow.d)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: dw.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, ow.d)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: dw.regexp,
          onchange: this.commit
        }), this.wordField = (0, ow.d)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: dw.wholeWord,
          onchange: this.commit
        }), this.dom = (0, ow.d)("div", {
          onkeydown: ww => this.keydown(ww),
          class: "cm-search"
        }, [this.searchField, xw("next", (() => Qw(ww)), [xd(ww, "next")]), xw("prev", (() => Rw(ww)), [xd(ww, "previous")]), xw("select", (() => zw(ww)), [xd(ww, "all")]), (0, ow.d)("label", null, [this.caseField, xd(ww, "match case")]), (0, ow.d)("label", null, [this.reField, xd(ww, "regexp")]), (0, ow.d)("label", null, [this.wordField, xd(ww, "by word")]), ...ww.state.readOnly ? [] : [(0, ow.d)("br"), this.replaceField, xw("replace", (() => ew(ww)), [xd(ww, "replace")]), xw("replaceAll", (() => Gw(ww)), [xd(ww, "replace all")])], (0, ow.d)("button", {
          name: "close",
          onclick: () => gw(ww),
          "aria-label": xd(ww, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let ww = new Ew({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        ww.eq(this.query) || (this.query = ww, this.view.dispatch({
          effects: Aw.of(ww)
        }))
      }
      keydown(ww) {
        (0, sw.cb)(this.view, ww, "search-panel") ? ww.preventDefault(): 13 == ww.keyCode && ww.target == this.searchField ? (ww.preventDefault(), (ww.shiftKey ? Rw : Qw)(this.view)) : 13 == ww.keyCode && ww.target == this.replaceField && (ww.preventDefault(), ew(this.view))
      }
      update(ww) {
        for (let dw of ww.transactions)
          for (let ww of dw.effects) ww.is(Aw) && !ww.value.eq(this.query) && this.setQuery(ww.value)
      }
      setQuery(ww) {
        this.query = ww, this.searchField.value = ww.search, this.replaceField.value = ww.replace, this.caseField.checked = ww.caseSensitive, this.reField.checked = ww.regexp, this.wordField.checked = ww.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(yw).top
      }
    }

    function xd(ww, dw) {
      return ww.state.phrase(dw)
    }
    const sd = 30,
      Kd = /[\s\.,:;?!]/;

    function od(ww, dw) {
      let {
        from: xw,
        to: Kw
      } = dw, ow = ww.state.doc.lineAt(xw), vw = ww.state.doc.lineAt(Kw).to, Ow = Math.max(ow.from, xw - sd), Ww = Math.min(vw, Kw + sd), Sw = ww.state.sliceDoc(Ow, Ww);
      if (Ow != ow.from)
        for (let sw = 0; sw < sd; sw++)
          if (!Kd.test(Sw[sw + 1]) && Kd.test(Sw[sw])) {
            Sw = Sw.slice(sw);
            break
          } if (Ww != vw)
        for (let sw = Sw.length - 1; sw > Sw.length - sd; sw--)
          if (!Kd.test(Sw[sw - 1]) && Kd.test(Sw[sw])) {
            Sw = Sw.slice(0, sw);
            break
          } return sw.g.announce.of(`${ww.state.phrase("current match")}. ${Sw} ${ww.state.phrase("on line")} ${ow.number}.`)
    }
    const vd = sw.g.baseTheme({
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
      Od = [hw, Kw.r.low(lw), vd]
  },
  55142: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => aw,
      f: () => Cd,
      g: () => iK,
      h: () => mv,
      j: () => gd,
      n: () => Uw,
      q: () => ho,
      s: () => so,
      v: () => bo,
      y: () => Kv,
      B: () => dv,
      D: () => Mv,
      L: () => yo,
      H: () => uv,
      N: () => Vo,
      R: () => wv,
      U: () => lK,
      V: () => Av,
      Y: () => Zd,
      _: () => po,
      bb: () => ao,
      cb: () => RK,
      fb: () => Sv,
      ib: () => Wv,
      kb: () => Fo
    });
    for (var sw = xw(55133), Kw = xw(55148), ow = {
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
      }, vw = {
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
      }, Ow = "undefined" != typeof navigator && /Mac/.test(navigator.platform), Ww = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), Sw = 0; Sw < 10; Sw++) ow[48 + Sw] = ow[96 + Sw] = String(Sw);
    for (Sw = 1; Sw <= 24; Sw++) ow[Sw + 111] = "F" + Sw;
    for (Sw = 65; Sw <= 90; Sw++) ow[Sw] = String.fromCharCode(Sw + 32), vw[Sw] = String.fromCharCode(Sw);
    for (var Cw in ow) vw.hasOwnProperty(Cw) || (vw[Cw] = ow[Cw]);
    var Hw = xw(55150);
    let bw = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      mw = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const Dw = /Edge\/(\d+)/.exec(bw.userAgent),
      Yw = /MSIE \d/.test(bw.userAgent),
      tw = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(bw.userAgent),
      Mw = !!(Yw || tw || Dw),
      nw = !Mw && /gecko\/(\d+)/i.test(bw.userAgent),
      Vw = !Mw && /Chrome\/(\d+)/.exec(bw.userAgent),
      Iw = "webkitFontSmoothing" in mw.documentElement.style,
      Nw = !Mw && /Apple Computer/.test(bw.vendor),
      Pw = Nw && (/Mobile\/\w+/.test(bw.userAgent) || bw.maxTouchPoints > 2);
    var yw = {
      mac: Pw || /Mac/.test(bw.platform),
      windows: /Win/.test(bw.platform),
      linux: /Linux|X11/.test(bw.platform),
      ie: Mw,
      ie_version: Yw ? mw.documentMode || 6 : tw ? +tw[1] : Dw ? +Dw[1] : 0,
      gecko: nw,
      gecko_version: nw ? +(/Firefox\/(\d+)/.exec(bw.userAgent) || [0, 0])[1] : 0,
      chrome: !!Vw,
      chrome_version: Vw ? +Vw[1] : 0,
      ios: Pw,
      android: /Android\b/.test(bw.userAgent),
      webkit: Iw,
      webkit_version: Iw ? +(/\bAppleWebKit\/(\d+)/.exec(bw.userAgent) || [0, 0])[1] : 0,
      safari: Nw,
      safari_version: Nw ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(bw.userAgent) || [0, 0])[1] : 0,
      tabSize: null != mw.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function Ew(ww, dw) {
      for (let xw in ww) "class" == xw && dw.class ? dw.class += " " + ww.class : "style" == xw && dw.style ? dw.style += ";" + ww.style : dw[xw] = ww[xw];
      return dw
    }
    const fw = Object.create(null);

    function Jw(ww, dw, xw) {
      if (ww == dw) return !0;
      ww || (ww = fw), dw || (dw = fw);
      let sw = Object.keys(ww),
        Kw = Object.keys(dw);
      if (sw.length - (xw && sw.indexOf(xw) > -1 ? 1 : 0) != Kw.length - (xw && Kw.indexOf(xw) > -1 ? 1 : 0)) return !1;
      for (let ow of sw)
        if (ow != xw && (-1 == Kw.indexOf(ow) || ww[ow] !== dw[ow])) return !1;
      return !0
    }

    function pw(ww, dw, xw) {
      let sw = !1;
      if (dw)
        for (let Kw in dw) xw && Kw in xw || (sw = !0, "style" == Kw ? ww.style.cssText = "" : ww.removeAttribute(Kw));
      if (xw)
        for (let Kw in xw) dw && dw[Kw] == xw[Kw] || (sw = !0, "style" == Kw ? ww.style.cssText = xw[Kw] : ww.setAttribute(Kw, xw[Kw]));
      return sw
    }

    function Tw(ww) {
      let dw = Object.create(null);
      for (let xw = 0; xw < ww.attributes.length; xw++) {
        let sw = ww.attributes[xw];
        dw[sw.name] = sw.value
      }
      return dw
    }
    class Uw {
      eq(ww) {
        return !1
      }
      updateDOM(ww, dw, xw) {
        return !1
      }
      compare(ww) {
        return this == ww || this.constructor == ww.constructor && this.eq(ww)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(ww) {
        return !0
      }
      coordsAt(ww, dw, xw) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(ww) {}
    }
    var iw = function(ww) {
      return ww[ww.Text = 0] = "Text", ww[ww.WidgetBefore = 1] = "WidgetBefore", ww[ww.WidgetAfter = 2] = "WidgetAfter", ww[ww.WidgetRange = 3] = "WidgetRange", ww
    }(iw || (iw = {}));
    class aw extends sw.z {
      constructor(ww, dw, xw, sw) {
        super(), this.startSide = ww, this.endSide = dw, this.widget = xw, this.spec = sw
      }
      get heightRelevant() {
        return !1
      }
      static mark(ww) {
        return new Aw(ww)
      }
      static widget(ww) {
        let dw = Math.max(-1e4, Math.min(1e4, ww.side || 0)),
          xw = !!ww.block;
        return dw += xw && !ww.inlineOrder ? dw > 0 ? 3e8 : -4e8 : dw > 0 ? 1e8 : -1e8, new hw(ww, dw, dw, xw, ww.widget || null, !1)
      }
      static replace(ww) {
        let dw, xw, sw = !!ww.block;
        if (ww.isBlockGap) dw = -5e8, xw = 4e8;
        else {
          let {
            start: Kw,
            end: ow
          } = qw(ww, sw);
          dw = (Kw ? sw ? -3e8 : -1 : 5e8) - 1, xw = 1 + (ow ? sw ? 2e8 : 1 : -6e8)
        }
        return new hw(ww, dw, xw, sw, ww.widget || null, !0)
      }
      static line(ww) {
        return new jw(ww)
      }
      static set(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return sw.x.of(ww, dw)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    aw.none = sw.x.empty;
    class Aw extends aw {
      constructor(ww) {
        let {
          start: dw,
          end: xw
        } = qw(ww);
        super(dw ? -1 : 5e8, xw ? 1 : -6e8, null, ww), this.tagName = ww.tagName || "span", this.attrs = ww.class && ww.attributes ? Ew(ww.attributes, {
          class: ww.class
        }) : ww.class ? {
          class: ww.class
        } : ww.attributes || fw
      }
      eq(ww) {
        return this == ww || ww instanceof Aw && this.tagName == ww.tagName && Jw(this.attrs, ww.attrs)
      }
      range(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
        if (ww >= dw) throw new RangeError("Mark decorations may not be empty");
        return super.range(ww, dw)
      }
    }
    Aw.prototype.point = !1;
    class jw extends aw {
      constructor(ww) {
        super(-2e8, -2e8, null, ww)
      }
      eq(ww) {
        return ww instanceof jw && this.spec.class == ww.spec.class && Jw(this.spec.attributes, ww.spec.attributes)
      }
      range(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
        if (dw != ww) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(ww, dw)
      }
    }
    jw.prototype.mapMode = sw.p.TrackBefore, jw.prototype.point = !0;
    class hw extends aw {
      constructor(ww, dw, xw, Kw, ow, vw) {
        super(dw, xw, ow, ww), this.block = Kw, this.isReplace = vw, this.mapMode = Kw ? dw <= 0 ? sw.p.TrackBefore : sw.p.TrackAfter : sw.p.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? iw.WidgetRange : this.startSide <= 0 ? iw.WidgetBefore : iw.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(ww) {
        return ww instanceof hw && (dw = this.widget, xw = ww.widget, dw == xw || !!(dw && xw && dw.compare(xw))) && this.block == ww.block && this.startSide == ww.startSide && this.endSide == ww.endSide;
        var dw, xw
      }
      range(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
        if (this.isReplace && (ww > dw || ww == dw && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && dw != ww) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(ww, dw)
      }
    }

    function qw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: xw,
          inclusiveEnd: sw
        } = ww;
      return null == xw && (xw = ww.inclusive), null == sw && (sw = ww.inclusive), {
        start: null !== xw && void 0 !== xw ? xw : dw,
        end: null !== sw && void 0 !== sw ? sw : dw
      }
    }

    function uw(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Kw = xw.length - 1;
      Kw >= 0 && xw[Kw] + sw >= ww ? xw[Kw] = Math.max(xw[Kw], dw) : xw.push(ww, dw)
    }
    hw.prototype.point = !0;
    class rw extends sw.z {
      constructor(ww, dw) {
        super(), this.tagName = ww, this.attributes = dw
      }
      eq(ww) {
        return ww == this || ww instanceof rw && this.tagName == ww.tagName && Jw(this.attributes, ww.attributes)
      }
      static create(ww) {
        return new rw(ww.tagName, ww.attributes || fw)
      }
      static set(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return sw.x.of(ww, dw)
      }
    }

    function lw(ww) {
      let dw;
      return dw = 11 == ww.nodeType ? ww.getSelection ? ww : ww.ownerDocument : ww, dw.getSelection()
    }

    function kw(ww, dw) {
      return !!dw && (ww == dw || ww.contains(1 != dw.nodeType ? dw.parentNode : dw))
    }

    function Qw(ww, dw) {
      if (!dw.anchorNode) return !1;
      try {
        return kw(ww, dw.anchorNode)
      } catch (xw) {
        return !1
      }
    }

    function Rw(ww) {
      return 3 == ww.nodeType ? Kd(ww, 0, ww.nodeValue.length).getClientRects() : 1 == ww.nodeType ? ww.getClientRects() : []
    }

    function zw(ww, dw, xw, sw) {
      return !!xw && (Fw(ww, dw, xw, sw, -1) || Fw(ww, dw, xw, sw, 1))
    }

    function ew(ww) {
      for (var dw = 0;; dw++)
        if (!(ww = ww.previousSibling)) return dw
    }

    function Gw(ww) {
      return 1 == ww.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(ww.nodeName)
    }

    function Fw(ww, dw, xw, sw, Kw) {
      for (;;) {
        if (ww == xw && dw == sw) return !0;
        if (dw == (Kw < 0 ? 0 : Zw(ww))) {
          if ("DIV" == ww.nodeName) return !1;
          let xw = ww.parentNode;
          if (!xw || 1 != xw.nodeType) return !1;
          dw = ew(ww) + (Kw < 0 ? 0 : 1), ww = xw
        } else {
          if (1 != ww.nodeType) return !1;
          if (1 == (ww = ww.childNodes[dw + (Kw < 0 ? -1 : 0)]).nodeType && "false" == ww.contentEditable) return !1;
          dw = Kw < 0 ? Zw(ww) : 0
        }
      }
    }

    function Zw(ww) {
      return 3 == ww.nodeType ? ww.nodeValue.length : ww.childNodes.length
    }

    function Xw(ww, dw) {
      let xw = dw ? ww.left : ww.right;
      return {
        left: xw,
        right: xw,
        top: ww.top,
        bottom: ww.bottom
      }
    }

    function Bw(ww) {
      let dw = ww.visualViewport;
      return dw ? {
        left: 0,
        right: dw.width,
        top: 0,
        bottom: dw.height
      } : {
        left: 0,
        right: ww.innerWidth,
        top: 0,
        bottom: ww.innerHeight
      }
    }

    function Lw(ww, dw) {
      let xw = dw.width / ww.offsetWidth,
        sw = dw.height / ww.offsetHeight;
      return (xw > .995 && xw < 1.005 || !isFinite(xw) || Math.abs(dw.width - ww.offsetWidth) < 1) && (xw = 1), (sw > .995 && sw < 1.005 || !isFinite(sw) || Math.abs(dw.height - ww.offsetHeight) < 1) && (sw = 1), {
        scaleX: xw,
        scaleY: sw
      }
    }

    function gw(ww) {
      let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        xw = ww.ownerDocument,
        sw = null,
        Kw = null;
      for (let ow = ww.parentNode; ow && (ow != xw.body && (dw && !sw || !Kw));)
        if (1 == ow.nodeType) !Kw && ow.scrollHeight > ow.clientHeight && (Kw = ow), dw && !sw && ow.scrollWidth > ow.clientWidth && (sw = ow), ow = ow.assignedSlot || ow.parentNode;
        else {
          if (11 != ow.nodeType) break;
          ow = ow.host
        } return {
        x: sw,
        y: Kw
      }
    }
    rw.prototype.startSide = rw.prototype.endSide = -1;
    class wd {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(ww) {
        return this.anchorNode == ww.anchorNode && this.anchorOffset == ww.anchorOffset && this.focusNode == ww.focusNode && this.focusOffset == ww.focusOffset
      }
      setRange(ww) {
        let {
          anchorNode: dw,
          focusNode: xw
        } = ww;
        this.set(dw, Math.min(ww.anchorOffset, dw ? Zw(dw) : 0), xw, Math.min(ww.focusOffset, xw ? Zw(xw) : 0))
      }
      set(ww, dw, xw, sw) {
        this.anchorNode = ww, this.anchorOffset = dw, this.focusNode = xw, this.focusOffset = sw
      }
    }
    let dd, xd = null;

    function sd(ww) {
      if (ww.setActive) return ww.setActive();
      if (xd) return ww.focus(xd);
      let dw = [];
      for (let xw = ww; xw && (dw.push(xw, xw.scrollTop, xw.scrollLeft), xw != xw.ownerDocument); xw = xw.parentNode);
      if (ww.focus(null == xd ? {
          get preventScroll() {
            return xd = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !xd) {
        xd = !1;
        for (let ww = 0; ww < dw.length;) {
          let xw = dw[ww++],
            sw = dw[ww++],
            Kw = dw[ww++];
          xw.scrollTop != sw && (xw.scrollTop = sw), xw.scrollLeft != Kw && (xw.scrollLeft = Kw)
        }
      }
    }

    function Kd(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dw,
        sw = dd || (dd = document.createRange());
      return sw.setEnd(ww, xw), sw.setStart(ww, dw), sw
    }

    function od(ww, dw, xw, sw) {
      let Kw = {
        key: dw,
        code: dw,
        keyCode: xw,
        which: xw,
        cancelable: !0
      };
      sw && ({
        altKey: Kw.altKey,
        ctrlKey: Kw.ctrlKey,
        shiftKey: Kw.shiftKey,
        metaKey: Kw.metaKey
      } = sw);
      let ow = new KeyboardEvent("keydown", Kw);
      ow.synthetic = !0, ww.dispatchEvent(ow);
      let vw = new KeyboardEvent("keyup", Kw);
      return vw.synthetic = !0, ww.dispatchEvent(vw), ow.defaultPrevented || vw.defaultPrevented
    }

    function vd(ww) {
      return ww instanceof Window ? ww.pageYOffset > Math.max(0, ww.document.documentElement.scrollHeight - ww.innerHeight - 4) : ww.scrollTop > Math.max(1, ww.scrollHeight - ww.clientHeight - 4)
    }

    function Od(ww, dw) {
      for (let xw = ww, sw = dw;;) {
        if (3 == xw.nodeType && sw > 0) return {
          node: xw,
          offset: sw
        };
        if (1 == xw.nodeType && sw > 0) {
          if ("false" == xw.contentEditable) return null;
          xw = xw.childNodes[sw - 1], sw = Zw(xw)
        } else {
          if (!xw.parentNode || Gw(xw)) return null;
          sw = ew(xw), xw = xw.parentNode
        }
      }
    }

    function Wd(ww, dw) {
      for (let xw = ww, sw = dw;;) {
        if (3 == xw.nodeType && sw < xw.nodeValue.length) return {
          node: xw,
          offset: sw
        };
        if (1 == xw.nodeType && sw < xw.childNodes.length) {
          if ("false" == xw.contentEditable) return null;
          xw = xw.childNodes[sw], sw = 0
        } else {
          if (!xw.parentNode || Gw(xw)) return null;
          sw = ew(xw) + 1, xw = xw.parentNode
        }
      }
    }
    yw.safari && yw.safari_version >= 26 && (xd = !1);
    class Sd {
      constructor(ww, dw) {
        let xw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = ww, this.offset = dw, this.precise = xw
      }
      static before(ww, dw) {
        return new Sd(ww.parentNode, ew(ww), dw)
      }
      static after(ww, dw) {
        return new Sd(ww.parentNode, ew(ww) + 1, dw)
      }
    }
    var Cd = function(ww) {
      return ww[ww.LTR = 0] = "LTR", ww[ww.RTL = 1] = "RTL", ww
    }(Cd || (Cd = {}));
    const Hd = Cd.LTR,
      bd = Cd.RTL;

    function md(ww) {
      let dw = [];
      for (let xw = 0; xw < ww.length; xw++) dw.push(1 << +ww[xw]);
      return dw
    }
    const Dd = md("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      Yd = md("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      td = Object.create(null),
      cd = [];
    for (let rv of ["()", "[]", "{}"]) {
      let ww = rv.charCodeAt(0),
        dw = rv.charCodeAt(1);
      td[ww] = dw, td[dw] = -ww
    }

    function Md(ww) {
      return ww <= 247 ? Dd[ww] : 1424 <= ww && ww <= 1524 ? 2 : 1536 <= ww && ww <= 1785 ? Yd[ww - 1536] : 1774 <= ww && ww <= 2220 ? 4 : 8192 <= ww && ww <= 8204 ? 256 : 64336 <= ww && ww <= 65023 ? 4 : 1
    }
    const nd = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class Vd {
      get dir() {
        return this.level % 2 ? bd : Hd
      }
      constructor(ww, dw, xw) {
        this.from = ww, this.to = dw, this.level = xw
      }
      side(ww, dw) {
        return this.dir == dw == ww ? this.to : this.from
      }
      forward(ww, dw) {
        return ww == (this.dir == dw)
      }
      static find(ww, dw, xw, sw) {
        let Kw = -1;
        for (let ow = 0; ow < ww.length; ow++) {
          let vw = ww[ow];
          if (vw.from <= dw && vw.to >= dw) {
            if (vw.level == xw) return ow;
            (Kw < 0 || (0 != sw ? sw < 0 ? vw.from < dw : vw.to > dw : ww[Kw].level > vw.level)) && (Kw = ow)
          }
        }
        if (Kw < 0) throw new RangeError("Index out of range");
        return Kw
      }
    }

    function Id(ww, dw) {
      if (ww.length != dw.length) return !1;
      for (let xw = 0; xw < ww.length; xw++) {
        let sw = ww[xw],
          Kw = dw[xw];
        if (sw.from != Kw.from || sw.to != Kw.to || sw.direction != Kw.direction || !Id(sw.inner, Kw.inner)) return !1
      }
      return !0
    }
    const Nd = [];

    function Pd(ww, dw, xw, sw, Kw, ow, vw) {
      let Ow = sw % 2 ? 2 : 1;
      if (sw % 2 == Kw % 2)
        for (let Ww = dw, Sw = 0; Ww < xw;) {
          let dw = !0,
            Cw = !1;
          if (Sw == ow.length || Ww < ow[Sw].from) {
            let ww = Nd[Ww];
            ww != Ow && (dw = !1, Cw = 16 == ww)
          }
          let Hw = dw || 1 != Ow ? null : [],
            bw = dw ? sw : sw + 1,
            mw = Ww;
          ww: for (;;)
            if (Sw < ow.length && mw == ow[Sw].from) {
              if (Cw) break ww;
              let Dw = ow[Sw];
              if (!dw)
                for (let ww = Dw.to, dw = Sw + 1;;) {
                  if (ww == xw) break ww;
                  if (!(dw < ow.length && ow[dw].from == ww)) {
                    if (Nd[ww] == Ow) break ww;
                    break
                  }
                  ww = ow[dw++].to
                }
              if (Sw++, Hw) Hw.push(Dw);
              else {
                Dw.from > Ww && vw.push(new Vd(Ww, Dw.from, bw)), yd(ww, Dw.direction == Hd != !(bw % 2) ? sw + 1 : sw, Kw, Dw.inner, Dw.from, Dw.to, vw), Ww = Dw.to
              }
              mw = Dw.to
            } else {
              if (mw == xw || (dw ? Nd[mw] != Ow : Nd[mw] == Ow)) break;
              mw++
            } Hw ? Pd(ww, Ww, mw, sw + 1, Kw, Hw, vw) : Ww < mw && vw.push(new Vd(Ww, mw, bw)), Ww = mw
        } else
          for (let Ww = xw, Sw = ow.length; Ww > dw;) {
            let xw = !0,
              Cw = !1;
            if (!Sw || Ww > ow[Sw - 1].to) {
              let ww = Nd[Ww - 1];
              ww != Ow && (xw = !1, Cw = 16 == ww)
            }
            let Hw = xw || 1 != Ow ? null : [],
              bw = xw ? sw : sw + 1,
              mw = Ww;
            ww: for (;;)
              if (Sw && mw == ow[Sw - 1].to) {
                if (Cw) break ww;
                let Dw = ow[--Sw];
                if (!xw)
                  for (let ww = Dw.from, xw = Sw;;) {
                    if (ww == dw) break ww;
                    if (!xw || ow[xw - 1].to != ww) {
                      if (Nd[ww - 1] == Ow) break ww;
                      break
                    }
                    ww = ow[--xw].from
                  }
                if (Hw) Hw.push(Dw);
                else {
                  Dw.to < Ww && vw.push(new Vd(Dw.to, Ww, bw)), yd(ww, Dw.direction == Hd != !(bw % 2) ? sw + 1 : sw, Kw, Dw.inner, Dw.from, Dw.to, vw), Ww = Dw.from
                }
                mw = Dw.from
              } else {
                if (mw == dw || (xw ? Nd[mw - 1] != Ow : Nd[mw - 1] == Ow)) break;
                mw--
              } Hw ? Pd(ww, mw, Ww, sw + 1, Kw, Hw, vw) : mw < Ww && vw.push(new Vd(mw, Ww, bw)), Ww = mw
          }
    }

    function yd(ww, dw, xw, sw, Kw, ow, vw) {
      let Ow = dw % 2 ? 2 : 1;
      ! function(ww, dw, xw, sw, Kw) {
        for (let ow = 0; ow <= sw.length; ow++) {
          let vw = ow ? sw[ow - 1].to : dw,
            Ow = ow < sw.length ? sw[ow].from : xw,
            Ww = ow ? 256 : Kw;
          for (let dw = vw, xw = Ww, sw = Ww; dw < Ow; dw++) {
            let Kw = Md(ww.charCodeAt(dw));
            512 == Kw ? Kw = xw : 8 == Kw && 4 == sw && (Kw = 16), Nd[dw] = 4 == Kw ? 2 : Kw, 7 & Kw && (sw = Kw), xw = Kw
          }
          for (let ww = vw, dw = Ww, sw = Ww; ww < Ow; ww++) {
            let Kw = Nd[ww];
            if (128 == Kw) ww < Ow - 1 && dw == Nd[ww + 1] && 24 & dw ? Kw = Nd[ww] = dw : Nd[ww] = 256;
            else if (64 == Kw) {
              let Kw = ww + 1;
              for (; Kw < Ow && 64 == Nd[Kw];) Kw++;
              let ow = ww && 8 == dw || Kw < xw && 8 == Nd[Kw] ? 1 == sw ? 1 : 8 : 256;
              for (let dw = ww; dw < Kw; dw++) Nd[dw] = ow;
              ww = Kw - 1
            } else 8 == Kw && 1 == sw && (Nd[ww] = 1);
            dw = Kw, 7 & Kw && (sw = Kw)
          }
        }
      }(ww, Kw, ow, sw, Ow),
      function(ww, dw, xw, sw, Kw) {
        let ow = 1 == Kw ? 2 : 1;
        for (let vw = 0, Ow = 0, Ww = 0; vw <= sw.length; vw++) {
          let Sw = vw ? sw[vw - 1].to : dw,
            Cw = vw < sw.length ? sw[vw].from : xw;
          for (let dw, xw, sw, vw = Sw; vw < Cw; vw++)
            if (xw = td[dw = ww.charCodeAt(vw)])
              if (xw < 0) {
                for (let ww = Ow - 3; ww >= 0; ww -= 3)
                  if (cd[ww + 1] == -xw) {
                    let dw = cd[ww + 2],
                      xw = 2 & dw ? Kw : 4 & dw ? 1 & dw ? ow : Kw : 0;
                    xw && (Nd[vw] = Nd[cd[ww]] = xw), Ow = ww;
                    break
                  }
              } else {
                if (189 == cd.length) break;
                cd[Ow++] = vw, cd[Ow++] = dw, cd[Ow++] = Ww
              }
          else if (2 == (sw = Nd[vw]) || 1 == sw) {
            let ww = sw == Kw;
            Ww = ww ? 0 : 1;
            for (let dw = Ow - 3; dw >= 0; dw -= 3) {
              let xw = cd[dw + 2];
              if (2 & xw) break;
              if (ww) cd[dw + 2] |= 2;
              else {
                if (4 & xw) break;
                cd[dw + 2] |= 4
              }
            }
          }
        }
      }(ww, Kw, ow, sw, Ow),
      function(ww, dw, xw, sw) {
        for (let Kw = 0, ow = sw; Kw <= xw.length; Kw++) {
          let vw = Kw ? xw[Kw - 1].to : ww,
            Ow = Kw < xw.length ? xw[Kw].from : dw;
          for (let Ww = vw; Ww < Ow;) {
            let vw = Nd[Ww];
            if (256 == vw) {
              let vw = Ww + 1;
              for (;;)
                if (vw == Ow) {
                  if (Kw == xw.length) break;
                  vw = xw[Kw++].to, Ow = Kw < xw.length ? xw[Kw].from : dw
                } else {
                  if (256 != Nd[vw]) break;
                  vw++
                } let Sw = 1 == ow,
                Cw = Sw == (1 == (vw < dw ? Nd[vw] : sw)) ? Sw ? 1 : 2 : sw;
              for (let dw = vw, sw = Kw, ow = sw ? xw[sw - 1].to : ww; dw > Ww;) dw == ow && (dw = xw[--sw].from, ow = sw ? xw[sw - 1].to : ww), Nd[--dw] = Cw;
              Ww = vw
            } else ow = vw, Ww++
          }
        }
      }(Kw, ow, sw, Ow), Pd(ww, Kw, ow, dw, xw, sw, vw)
    }

    function Ed(ww, dw, xw) {
      if (!ww) return [new Vd(0, 0, dw == bd ? 1 : 0)];
      if (dw == Hd && !xw.length && !nd.test(ww)) return fd(ww.length);
      if (xw.length)
        for (; ww.length > Nd.length;) Nd[Nd.length] = 256;
      let sw = [],
        Kw = dw == Hd ? 0 : 1;
      return yd(ww, Kw, Kw, xw, 0, ww.length, sw), sw
    }

    function fd(ww) {
      return [new Vd(0, ww, 0)]
    }
    let Jd = "";

    function pd(ww, dw, xw, Kw, ow) {
      var vw;
      let Ow = Kw.head - ww.from,
        Ww = Vd.find(dw, Ow, null !== (vw = Kw.bidiLevel) && void 0 !== vw ? vw : -1, Kw.assoc),
        Sw = dw[Ww],
        Cw = Sw.side(ow, xw);
      if (Ow == Cw) {
        let ww = Ww += ow ? 1 : -1;
        if (ww < 0 || ww >= dw.length) return null;
        Sw = dw[Ww = ww], Ow = Sw.side(!ow, xw), Cw = Sw.side(ow, xw)
      }
      let Hw = (0, sw.V)(ww.text, Ow, Sw.forward(ow, xw));
      (Hw < Sw.from || Hw > Sw.to) && (Hw = Cw), Jd = ww.text.slice(Math.min(Ow, Hw), Math.max(Ow, Hw));
      let bw = Ww == (ow ? dw.length - 1 : 0) ? null : dw[Ww + (ow ? 1 : -1)];
      return bw && Hw == Cw && bw.level + (ow ? 0 : 1) < Sw.level ? sw.k.cursor(bw.side(!ow, xw) + ww.from, bw.forward(ow, xw) ? 1 : -1, bw.level) : sw.k.cursor(Hw + ww.from, Sw.forward(ow, xw) ? -1 : 1, Sw.level)
    }

    function Td(ww, dw, xw) {
      for (let sw = dw; sw < xw; sw++) {
        let dw = Md(ww.charCodeAt(sw));
        if (1 == dw) return Hd;
        if (2 == dw || 4 == dw) return bd
      }
      return Hd
    }
    const Ud = sw.m.define(),
      Ad = sw.m.define(),
      jd = sw.m.define(),
      hd = sw.m.define(),
      qd = sw.m.define(),
      ud = sw.m.define(),
      rd = sw.m.define(),
      ld = sw.m.define(),
      kd = sw.m.define(),
      Qd = sw.m.define({
        combine: ww => ww.some((ww => ww))
      }),
      Rd = sw.m.define({
        combine: ww => ww.some((ww => ww))
      }),
      zd = sw.m.define();
    class ed {
      constructor(ww, dw, xw, sw, Kw) {
        let ow = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = ww, this.y = dw, this.x = xw, this.yMargin = sw, this.xMargin = Kw, this.isSnapshot = ow
      }
      map(ww) {
        return ww.empty ? this : new ed(this.range.map(ww), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(ww) {
        return this.range.to <= ww.doc.length ? this : new ed(sw.k.cursor(ww.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const Gd = sw.B.define({
        map: (ww, dw) => ww.map(dw)
      }),
      Fd = sw.B.define();

    function Zd(ww, dw, xw) {
      let sw = ww.facet(hd);
      sw.length ? sw[0](dw) : window.onerror && window.onerror(String(dw), xw, void 0, void 0, dw) || (xw ? console.error(xw + ":", dw) : console.error(dw))
    }
    const Xd = sw.m.define({
      combine: ww => !ww.length || ww[0]
    });
    let Bd = 0;
    const Ld = sw.m.define({
      combine: ww => ww.filter(((dw, xw) => {
        for (let sw = 0; sw < xw; sw++)
          if (ww[sw].plugin == dw.plugin) return !1;
        return !0
      }))
    });
    class gd {
      constructor(ww, dw, xw, sw, Kw) {
        this.id = ww, this.create = dw, this.domEventHandlers = xw, this.domEventObservers = sw, this.baseExtensions = Kw(this), this.extension = this.baseExtensions.concat(Ld.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(ww) {
        return this.baseExtensions.concat(Ld.of({
          plugin: this,
          arg: ww
        }))
      }
      static define(ww, dw) {
        const {
          eventHandlers: xw,
          eventObservers: sw,
          provide: Kw,
          Nd: ow
        } = dw || {};
        return new gd(Bd++, ww, xw, sw, (ww => {
          let dw = [];
          return ow && dw.push(sx.of((dw => {
            let xw = dw.plugin(ww);
            return xw ? ow(xw) : aw.none
          }))), Kw && dw.push(Kw(ww)), dw
        }))
      }
      static fromClass(ww, dw) {
        return gd.define(((dw, xw) => new ww(dw, xw)), dw)
      }
    }
    class wx {
      constructor(ww) {
        this.spec = ww, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(ww) {
        if (this.value) {
          if (this.mustUpdate) {
            let ww = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(ww)
            } catch (dw) {
              if (Zd(ww.state, dw, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (xw) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(ww, this.spec.arg)
        } catch (dw) {
          Zd(ww.state, dw, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(ww) {
        var dw;
        if (null === (dw = this.value) || void 0 === dw ? void 0 : dw.destroy) try {
          this.value.destroy()
        } catch (xw) {
          Zd(ww.state, xw, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const dx = sw.m.define(),
      xx = sw.m.define(),
      sx = sw.m.define(),
      Kx = sw.m.define(),
      ox = sw.m.define(),
      vx = sw.m.define(),
      Ox = sw.m.define();

    function Wx(ww, dw) {
      let xw = ww.state.facet(Ox);
      if (!xw.length) return xw;
      let Kw = xw.map((dw => dw instanceof Function ? dw(ww) : dw)),
        ow = [];
      return sw.x.spans(Kw, dw.from, dw.to, {
        point() {},
        span(ww, xw, sw, Kw) {
          let vw = ww - dw.from,
            Ow = xw - dw.from,
            Ww = ow;
          for (let ow = sw.length - 1; ow >= 0; ow--, Kw--) {
            let ww, xw = sw[ow].spec.bidiIsolate;
            if (null == xw && (xw = Td(dw.text, vw, Ow)), Kw > 0 && Ww.length && (ww = Ww[Ww.length - 1]).to == vw && ww.direction == xw) ww.to = Ow, Ww = ww.inner;
            else {
              let ww = {
                from: vw,
                to: Ow,
                direction: xw,
                inner: []
              };
              Ww.push(ww), Ww = ww.inner
            }
          }
        }
      }), ow
    }
    const Sx = sw.m.define();

    function Cx(ww) {
      let dw = 0,
        xw = 0,
        sw = 0,
        Kw = 0;
      for (let ow of ww.state.facet(Sx)) {
        let vw = ow(ww);
        vw && (null != vw.left && (dw = Math.max(dw, vw.left)), null != vw.right && (xw = Math.max(xw, vw.right)), null != vw.top && (sw = Math.max(sw, vw.top)), null != vw.bottom && (Kw = Math.max(Kw, vw.bottom)))
      }
      return {
        left: dw,
        right: xw,
        top: sw,
        bottom: Kw
      }
    }
    const Hx = sw.m.define();
    class bx {
      constructor(ww, dw, xw, sw) {
        this.fromA = ww, this.toA = dw, this.fromB = xw, this.toB = sw
      }
      join(ww) {
        return new bx(Math.min(this.fromA, ww.fromA), Math.max(this.toA, ww.toA), Math.min(this.fromB, ww.fromB), Math.max(this.toB, ww.toB))
      }
      addToSet(ww) {
        let dw = ww.length,
          xw = this;
        for (; dw > 0; dw--) {
          let sw = ww[dw - 1];
          if (!(sw.fromA > xw.toA)) {
            if (sw.toA < xw.fromA) break;
            xw = xw.join(sw), ww.splice(dw - 1, 1)
          }
        }
        return ww.splice(dw, 0, xw), ww
      }
      static extendWithRanges(ww, dw) {
        if (0 == dw.length) return ww;
        let xw = [];
        for (let sw = 0, Kw = 0, ow = 0;;) {
          let vw = sw < ww.length ? ww[sw].fromB : 1e9,
            Ow = Kw < dw.length ? dw[Kw] : 1e9,
            Ww = Math.min(vw, Ow);
          if (1e9 == Ww) break;
          let Sw = Ww + ow,
            Cw = Ww,
            Hw = Sw;
          for (;;)
            if (Kw < dw.length && dw[Kw] <= Cw) {
              let xw = dw[Kw + 1];
              Kw += 2, Cw = Math.max(Cw, xw);
              for (let dw = sw; dw < ww.length && ww[dw].fromB <= Cw; dw++) ow = ww[dw].toA - ww[dw].toB;
              Hw = Math.max(Hw, xw + ow)
            } else {
              if (!(sw < ww.length && ww[sw].fromB <= Cw)) break;
              {
                let dw = ww[sw++];
                Cw = Math.max(Cw, dw.toB), Hw = Math.max(Hw, dw.toA), ow = dw.toA - dw.toB
              }
            } xw.push(new bx(Sw, Hw, Ww, Cw))
        }
        return xw
      }
    }
    class mx {
      constructor(ww, dw, xw) {
        this.view = ww, this.state = dw, this.transactions = xw, this.flags = 0, this.startState = ww.state, this.changes = sw.ChangeSet.empty(this.startState.doc.length);
        for (let sw of xw) this.changes = this.changes.compose(sw.changes);
        let Kw = [];
        this.changes.iterChangedRanges(((ww, dw, xw, sw) => Kw.push(new bx(ww, dw, xw, sw)))), this.changedRanges = Kw
      }
      static create(ww, dw, xw) {
        return new mx(ww, dw, xw)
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
        return this.transactions.some((ww => ww.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const Dx = [];
    class Yx {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = ww, this.length = dw, this.flags = xw, this.parent = null, ww.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return Dx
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
      sync(ww) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let ww = this.domAttrs;
          ww && function(ww, dw) {
            for (let xw = ww.attributes.length - 1; xw >= 0; xw--) {
              let sw = ww.attributes[xw].name;
              null == dw[sw] && ww.removeAttribute(sw)
            }
            for (let xw in dw) {
              let sw = dw[xw];
              "style" == xw ? ww.style.cssText = sw : ww.getAttribute(xw) != sw && ww.setAttribute(xw, sw)
            }
          }(this.dom, ww)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(ww) {
        this.dom = ww, ww.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let xw of this.children) {
          if (xw == ww) return dw;
          dw += xw.length + xw.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(ww) {
        return this.posBefore(ww) + ww.length
      }
      covers(ww) {
        return !0
      }
      coordsIn(ww, dw) {
        return null
      }
      domPosFor(ww, dw) {
        let xw = ew(this.dom),
          sw = this.length ? ww > 0 : dw > 0;
        return new Sd(this.parent.dom, xw + (sw ? 1 : 0), 0 == ww || ww == this.length)
      }
      markDirty(ww) {
        this.flags &= -3, ww && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let ww = this; ww; ww = ww.parent)
          if (ww instanceof Mx) return ww;
        return null
      }
      static get(ww) {
        return ww.cmTile
      }
    }
    class tx extends Yx {
      constructor(ww) {
        super(ww, 0), this._children = []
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
      append(ww) {
        this.children.push(ww), ww.parent = this
      }
      sync(ww) {
        if (2 & this.flags) return;
        super.sync(ww);
        let dw, xw = this.dom,
          sw = null,
          Kw = (null === ww || void 0 === ww ? void 0 : ww.node) == xw ? ww : null,
          ow = 0;
        for (let vw of this.children) {
          if (vw.sync(ww), ow += vw.length + vw.breakAfter, dw = sw ? sw.nextSibling : xw.firstChild, Kw && dw != vw.dom && (Kw.written = !0), vw.dom.parentNode == xw)
            for (; dw && dw != vw.dom;) dw = cx(dw);
          else xw.insertBefore(vw.dom, dw);
          sw = vw.dom
        }
        for (dw = sw ? sw.nextSibling : xw.firstChild, Kw && dw && (Kw.written = !0); dw;) dw = cx(dw);
        this.length = ow
      }
    }

    function cx(ww) {
      let dw = ww.nextSibling;
      return ww.parentNode.removeChild(ww), dw
    }
    class Mx extends tx {
      constructor(ww, dw) {
        super(dw), this.view = ww
      }
      owns(ww) {
        for (; ww; ww = ww.parent)
          if (ww == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(ww) {
        for (;;) {
          if (!ww) return null;
          let dw = Yx.get(ww);
          if (dw && this.owns(dw)) return dw;
          ww = ww.parentNode
        }
      }
      blockTiles(ww) {
        for (let dw = [], xw = this, sw = 0, Kw = 0;;)
          if (sw == xw.children.length) {
            if (!dw.length) return;
            xw = xw.parent, xw.breakAfter && Kw++, sw = dw.pop()
          } else {
            let ow = xw.children[sw++];
            if (ow instanceof nx) dw.push(sw), xw = ow, sw = 0;
            else {
              let dw = Kw + ow.length,
                xw = ww(ow, Kw);
              if (void 0 !== xw) return xw;
              Kw = dw + ow.breakAfter
            }
          }
      }
      resolveBlock(ww, dw) {
        let xw, sw, Kw = -1,
          ow = -1;
        if (this.blockTiles(((vw, Ow) => {
            let Ww = Ow + vw.length;
            if (ww >= Ow && ww <= Ww) {
              if (vw.isWidget() && dw >= -1 && dw <= 1) {
                if (32 & vw.flags) return !0;
                16 & vw.flags && (xw = void 0)
              }(Ow < ww || ww == Ww && (dw < -1 ? vw.length : vw.covers(1))) && (!xw || !vw.isWidget() && xw.isWidget()) && (xw = vw, Kw = ww - Ow), (Ww > ww || ww == Ow && (dw > 1 ? vw.length : vw.covers(-1))) && (!sw || !vw.isWidget() && sw.isWidget()) && (sw = vw, ow = ww - Ow)
            }
          })), !xw && !sw) throw new Error("No tile at position " + ww);
        return xw && dw < 0 || !sw ? {
          tile: xw,
          offset: Kw
        } : {
          tile: sw,
          offset: ow
        }
      }
    }
    class nx extends tx {
      constructor(ww, dw) {
        super(ww), this.wrapper = dw
      }
      isBlock() {
        return !0
      }
      covers(ww) {
        return !!this.children.length && (ww < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (ww, dw) {
        let xw = new nx(dw || document.createElement(ww.tagName), ww);
        return dw || (xw.flags |= 4), xw
      }
    }
    class Vx extends tx {
      constructor(ww, dw) {
        super(ww), this.attrs = dw
      }
      isLine() {
        return !0
      }
      static start(ww, dw, xw) {
        let sw = new Vx(dw || document.createElement("div"), ww);
        return dw && xw || (sw.flags |= 4), sw
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(ww, dw, xw) {
        let sw = null,
          Kw = -1,
          ow = null,
          vw = -1;
        ! function ww(Ow, Ww) {
          for (let Sw = 0, Cw = 0; Sw < Ow.children.length && Cw <= Ww; Sw++) {
            let Hw = Ow.children[Sw],
              bw = Cw + Hw.length;
            bw >= Ww && (Hw.isComposite() ? ww(Hw, Ww - Cw) : (!ow || ow.isHidden && (dw > 0 || xw && Ix(ow, Hw))) && (bw > Ww || 32 & Hw.flags) ? (ow = Hw, vw = Ww - Cw) : (Cw < Ww || 16 & Hw.flags && !Hw.isHidden) && (sw = Hw, Kw = Ww - Cw)), Cw = bw
          }
        }(this, ww);
        let Ow = (dw < 0 ? sw : ow) || sw || ow;
        return Ow ? {
          tile: Ow,
          offset: Ow == sw ? Kw : vw
        } : null
      }
      coordsIn(ww, dw) {
        let xw = this.resolveInline(ww, dw, !0);
        return xw ? xw.tile.coordsIn(Math.max(0, xw.offset), dw) : function(ww) {
          let dw = ww.dom.lastChild;
          if (!dw) return ww.dom.getBoundingClientRect();
          let xw = Rw(dw);
          return xw[xw.length - 1] || null
        }(this)
      }
      domIn(ww, dw) {
        let xw = this.resolveInline(ww, dw);
        if (xw) {
          let {
            tile: ww,
            offset: sw
          } = xw;
          if (this.dom.contains(ww.dom)) return ww.isText() ? new Sd(ww.dom, Math.min(ww.dom.nodeValue.length, sw)) : ww.domPosFor(sw, 16 & ww.flags ? 1 : 32 & ww.flags ? -1 : dw);
          let Kw = xw.tile.parent,
            ow = !1;
          for (let dw of Kw.children) {
            if (ow) return new Sd(dw.dom, 0);
            dw == xw.tile && (ow = !0)
          }
        }
        return new Sd(this.dom, 0)
      }
    }

    function Ix(ww, dw) {
      let xw = ww.coordsIn(0, 1),
        sw = dw.coordsIn(0, 1);
      return xw && sw && sw.top < xw.bottom
    }
    class Nx extends tx {
      constructor(ww, dw) {
        super(ww), this.mark = dw
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (ww, dw) {
        let xw = new Nx(dw || document.createElement(ww.tagName), ww);
        return dw || (xw.flags |= 4), xw
      }
    }
    class Px extends Yx {
      constructor(ww, dw) {
        super(ww, dw.length), this.text = dw
      }
      sync(ww) {
        2 & this.flags || (super.sync(ww), this.dom.nodeValue != this.text && (ww && ww.node == this.dom && (ww.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(ww, dw) {
        let xw = this.dom.nodeValue.length;
        ww > xw && (ww = xw);
        let sw = ww,
          Kw = ww,
          ow = 0;
        0 == ww && dw < 0 || ww == xw && dw >= 0 ? yw.chrome || yw.gecko || (ww ? (sw--, ow = 1) : Kw < xw && (Kw++, ow = -1)) : dw < 0 ? sw-- : Kw < xw && Kw++;
        let vw = Kd(this.dom, sw, Kw).getClientRects();
        if (!vw.length) return null;
        let Ow = vw[(ow ? ow < 0 : dw >= 0) ? 0 : vw.length - 1];
        return yw.safari && !ow && 0 == Ow.width && (Ow = Array.prototype.find.call(vw, (ww => ww.width)) || Ow), ow ? Xw(Ow, ow < 0) : Ow || null
      }
      static of (ww, dw) {
        let xw = new Px(dw || document.createTextNode(ww), ww);
        return dw || (xw.flags |= 2), xw
      }
    }
    class yx extends Yx {
      constructor(ww, dw, xw, sw) {
        super(ww, dw, sw), this.widget = xw
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(ww) {
        return !(48 & this.flags) && (this.flags & (ww < 0 ? 64 : 128)) > 0
      }
      coordsIn(ww, dw) {
        return this.coordsInWidget(ww, dw, !1)
      }
      coordsInWidget(ww, dw, xw) {
        let sw = this.widget.coordsAt(this.dom, ww, dw);
        if (sw) return sw;
        if (xw) return Xw(this.dom.getBoundingClientRect(), this.length ? 0 == ww : dw <= 0);
        {
          let dw = this.dom.getClientRects(),
            xw = null;
          if (!dw.length) return null;
          let sw = !!(16 & this.flags) || !(32 & this.flags) && ww > 0;
          for (let Kw = sw ? dw.length - 1 : 0; xw = dw[Kw], !(ww > 0 ? 0 == Kw : Kw == dw.length - 1 || xw.top < xw.bottom); Kw += sw ? -1 : 1);
          return Xw(xw, !sw)
        }
      }
      get overrideDOMText() {
        if (!this.length) return sw.H.empty;
        let {
          root: ww
        } = this;
        if (!ww) return sw.H.empty;
        let dw = this.posAtStart;
        return ww.view.state.doc.slice(dw, dw + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (ww, dw, xw, sw, Kw) {
        return Kw || (Kw = ww.toDOM(dw), ww.editable || (Kw.contentEditable = "false")), new yx(Kw, xw, ww, sw)
      }
    }
    class Ex extends Yx {
      constructor(ww) {
        let dw = document.createElement("img");
        dw.className = "cm-widgetBuffer", dw.setAttribute("aria-hidden", "true"), super(dw, 0, ww)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return sw.H.empty
      }
      coordsIn(ww) {
        return this.dom.getBoundingClientRect()
      }
    }
    class fx {
      constructor(ww) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = ww
      }
      advance(ww, dw, xw) {
        let {
          tile: sw,
          index: Kw,
          beforeBreak: ow,
          parents: vw
        } = this;
        for (; ww || dw > 0;)
          if (sw.isComposite())
            if (ow) {
              if (!ww) break;
              xw && xw.break(), ww--, ow = !1
            } else if (Kw == sw.children.length) {
          if (!ww && !vw.length) break;
          xw && xw.leave(sw), ow = !!sw.breakAfter, ({
            tile: sw,
            index: Kw
          } = vw.pop()), Kw++
        } else {
          let Ow = sw.children[Kw],
            Ww = Ow.breakAfter;
          !(dw > 0 ? Ow.length <= ww : Ow.length < ww) || xw && !1 === xw.skip(Ow, 0, Ow.length) && Ow.isComposite ? (vw.push({
            tile: sw,
            index: Kw
          }), sw = Ow, Kw = 0, xw && Ow.isComposite() && xw.enter(Ow)) : (ow = !!Ww, Kw++, ww -= Ow.length)
        } else if (Kw == sw.length) ow = !!sw.breakAfter, ({
          tile: sw,
          index: Kw
        } = vw.pop()), Kw++;
        else {
          if (!ww) break;
          {
            let dw = Math.min(ww, sw.length - Kw);
            xw && xw.skip(sw, Kw, Kw + dw), ww -= dw, Kw += dw
          }
        }
        return this.tile = sw, this.index = Kw, this.beforeBreak = ow, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class Jx {
      constructor(ww, dw, xw, sw) {
        this.from = ww, this.to = dw, this.wrapper = xw, this.rank = sw
      }
    }
    class px {
      constructor(ww, dw, xw) {
        this.cache = ww, this.root = dw, this.blockWrappers = xw, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(ww, dw, xw, sw) {
        var Kw;
        this.flushBuffer();
        let ow = this.ensureMarks(dw, xw),
          vw = ow.lastChild;
        if (vw && vw.isText() && !(8 & vw.flags) && vw.length + ww.length < 512) {
          this.cache.reused.set(vw, 2), (ow.children[ow.children.length - 1] = new Px(vw.dom, vw.text + ww)).parent = ow
        } else ow.append(sw || Px.of(ww, null === (Kw = this.cache.find(Px)) || void 0 === Kw ? void 0 : Kw.dom));
        this.pos += ww.length, this.afterWidget = null
      }
      addComposition(ww, dw) {
        let xw = this.curLine;
        xw.dom != dw.line.dom && (xw.setDOM(this.cache.reused.has(dw.line) ? hx(dw.line.dom) : dw.line.dom), this.cache.reused.set(dw.line, 2));
        let sw = xw;
        for (let vw = dw.marks.length - 1; vw >= 0; vw--) {
          let ww = dw.marks[vw],
            xw = sw.lastChild;
          if (xw instanceof Nx && xw.mark.eq(ww.mark)) xw.dom != ww.dom && xw.setDOM(hx(ww.dom)), sw = xw;
          else {
            if (this.cache.reused.get(ww)) {
              let dw = Yx.get(ww.dom);
              dw && dw.setDOM(hx(ww.dom))
            }
            let dw = Nx.of(ww.mark, ww.dom);
            sw.append(dw), sw = dw
          }
          this.cache.reused.set(ww, 2)
        }
        let Kw = Yx.get(ww.text);
        Kw && this.cache.reused.set(Kw, 2);
        let ow = new Px(ww.text, ww.text.nodeValue);
        ow.flags |= 8, sw.append(ow)
      }
      addInlineWidget(ww, dw, xw) {
        let sw = this.afterWidget && 48 & ww.flags && (48 & this.afterWidget.flags) == (48 & ww.flags);
        sw || this.flushBuffer();
        let Kw = this.ensureMarks(dw, xw);
        sw || 16 & ww.flags || Kw.append(this.getBuffer(1)), Kw.append(ww), this.pos += ww.length, this.afterWidget = ww
      }
      addMark(ww, dw, xw) {
        this.flushBuffer(), this.ensureMarks(dw, xw).append(ww), this.pos += ww.length, this.afterWidget = null
      }
      addBlockWidget(ww) {
        this.getBlockPos().append(ww), this.pos += ww.length, this.lastBlock = ww, this.endLine()
      }
      continueWidget(ww) {
        (this.afterWidget || this.lastBlock).length += ww, this.pos += ww
      }
      addLineStart(ww, dw) {
        var xw;
        ww || (ww = jx);
        let sw = Vx.start(ww, dw || (null === (xw = this.cache.find(Vx)) || void 0 === xw ? void 0 : xw.dom), !!dw);
        this.getBlockPos().append(this.lastBlock = this.curLine = sw)
      }
      addLine(ww) {
        this.getBlockPos().append(ww), this.pos += ww.length, this.lastBlock = ww, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(ww) {
        this.blockPosCovered() || this.addLineStart(ww)
      }
      ensureLine(ww) {
        this.curLine || this.addLineStart(ww)
      }
      ensureMarks(ww, dw) {
        var xw;
        let sw = this.curLine;
        for (let Kw = ww.length - 1; Kw >= 0; Kw--) {
          let ow, vw = ww[Kw];
          if (dw > 0 && (ow = sw.lastChild) && ow instanceof Nx && ow.mark.eq(vw)) sw = ow, dw--;
          else {
            let ww = Nx.of(vw, null === (xw = this.cache.find(Nx, (ww => ww.mark.eq(vw)))) || void 0 === xw ? void 0 : xw.dom);
            sw.append(ww), sw = ww, dw = 0
          }
        }
        return sw
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let ww = this.curLine.lastChild;
          ww && Ax(this.curLine, !1) && ("BR" == ww.dom.nodeName || !ww.isWidget() || yw.ios && Ax(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(ux, 0, 32) || new yx(ux.toDOM(), 0, ux, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let ww = this.wrappers.length - 1; ww >= 0; ww--) this.wrappers[ww].to < this.pos && this.wrappers.splice(ww, 1);
        for (let ww = this.blockWrappers; ww.value && ww.from <= this.pos; ww.next())
          if (ww.to >= this.pos) {
            let dw = new Jx(ww.from, ww.to, ww.value, ww.rank),
              xw = this.wrappers.length;
            for (; xw > 0 && (this.wrappers[xw - 1].rank - dw.rank || this.wrappers[xw - 1].to - dw.to) < 0;) xw--;
            this.wrappers.splice(xw, 0, dw)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var ww;
        this.updateBlockWrappers();
        let dw = this.root;
        for (let xw of this.wrappers) {
          let sw = dw.lastChild;
          if (xw.from < this.pos && sw instanceof nx && sw.wrapper.eq(xw.wrapper)) dw = sw;
          else {
            let sw = nx.of(xw.wrapper, null === (ww = this.cache.find(nx, (ww => ww.wrapper.eq(xw.wrapper)))) || void 0 === ww ? void 0 : ww.dom);
            dw.append(sw), dw = sw
          }
        }
        return dw
      }
      blockPosCovered() {
        let ww = this.lastBlock;
        return null != ww && !ww.breakAfter && (!ww.isWidget() || (160 & ww.flags) > 0)
      }
      getBuffer(ww) {
        let dw = 2 | (ww < 0 ? 16 : 32),
          xw = this.cache.find(Ex, void 0, 1);
        return xw && (xw.flags = dw), xw || new Ex(dw)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class Tx {
      constructor(ww) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = ww.iter()
      }
      skip(ww) {
        this.textOff + ww <= this.text.length ? this.textOff += ww : (this.skipCount += ww - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(ww) {
        if (this.textOff == this.text.length) {
          let {
            value: dw,
            lineBreak: xw,
            done: sw
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, sw) throw new Error("Ran out of text content when drawing inline views");
          this.text = dw;
          let Kw = this.textOff = Math.min(ww, dw.length);
          return xw ? null : dw.slice(0, Kw)
        }
        let dw = Math.min(this.text.length, this.textOff + ww),
          xw = this.text.slice(this.textOff, dw);
        return this.textOff = dw, xw
      }
    }
    const Ux = [yx, Vx, Px, Nx, Ex, nx, Mx];
    for (let rv = 0; rv < Ux.length; rv++) Ux[rv].bucket = rv;
    class ix {
      constructor(ww) {
        this.view = ww, this.buckets = Ux.map((() => [])), this.index = Ux.map((() => 0)), this.reused = new Map
      }
      add(ww) {
        let dw = ww.constructor.bucket,
          xw = this.buckets[dw];
        xw.length < 6 ? xw.push(ww) : xw[this.index[dw] = (this.index[dw] + 1) % 6] = ww
      }
      find(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          sw = ww.bucket,
          Kw = this.buckets[sw],
          ow = this.index[sw];
        for (let vw = Kw.length - 1; vw >= 0; vw--) {
          let ww = (vw + ow) % Kw.length,
            Ow = Kw[ww];
          if ((!dw || dw(Ow)) && !this.reused.has(Ow)) return Kw.splice(ww, 1), ww < ow && this.index[sw]--, this.reused.set(Ow, xw), Ow
        }
        return null
      }
      findWidget(ww, dw, xw) {
        let sw = this.buckets[0];
        if (sw.length)
          for (let Kw = 0, ow = 0;; Kw++) {
            if (Kw == sw.length) {
              if (ow) return null;
              ow = 1, Kw = 0
            }
            let vw = sw[Kw];
            if (!this.reused.has(vw) && (0 == ow ? vw.widget.compare(ww) : vw.widget.constructor == ww.constructor && ww.updateDOM(vw.dom, this.view, vw.widget))) return sw.splice(Kw, 1), Kw < this.index[0] && this.index[0]--, vw.widget == ww && vw.length == dw && (497 & vw.flags) == xw ? (this.reused.set(vw, 1), vw) : (this.reused.set(vw, 2), new yx(vw.dom, dw, ww, -498 & vw.flags | xw))
          }
      }
      reuse(ww) {
        return this.reused.set(ww, 1), ww
      }
      maybeReuse(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(ww)) return this.reused.set(ww, dw), ww.dom
      }
      clear() {
        for (let ww = 0; ww < this.buckets.length; ww++) this.buckets[ww].length = this.index[ww] = 0
      }
    }
    class ax {
      constructor(ww, dw, xw, Kw, ow) {
        this.view = ww, this.Nd = Kw, this.disallowBlockEffectsFor = ow, this.openWidget = !1, this.openMarks = 0, this.cache = new ix(ww), this.text = new Tx(ww.state.doc), this.builder = new px(this.cache, new Mx(ww, ww.contentDOM), sw.x.iter(xw)), this.cache.reused.set(dw, 2), this.old = new fx(dw), this.reuseWalker = {
          skip: (ww, dw, xw) => {
            if (this.cache.add(ww), ww.isComposite()) return !1
          },
          enter: ww => this.cache.add(ww),
          leave: () => {},
          break: () => {}
        }
      }
      run(ww, dw) {
        let xw = dw && this.getCompositionContext(dw.text);
        for (let sw = 0, Kw = 0, ow = 0;;) {
          let vw = ow < ww.length ? ww[ow++] : null,
            Ow = vw ? vw.fromA : this.old.root.length;
          if (Ow > sw) {
            let ww = Ow - sw;
            this.preserve(ww, !ow, !vw), sw = Ow, Kw += ww
          }
          if (!vw) break;
          dw && vw.fromA <= dw.range.fromA && vw.toA >= dw.range.toA ? (this.forward(vw.fromA, dw.range.fromA, dw.range.fromA < dw.range.toA ? 1 : -1), this.emit(Kw, dw.range.fromB), this.cache.clear(), this.builder.addComposition(dw, xw), this.text.skip(dw.range.toB - dw.range.fromB), this.forward(dw.range.fromA, vw.toA), this.emit(dw.range.toB, vw.toB)) : (this.forward(vw.fromA, vw.toA), this.emit(Kw, vw.toB)), Kw = vw.toB, sw = vw.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(ww, dw, xw) {
        let sw = function(ww) {
            let dw = [];
            for (let xw = ww.parents.length; xw > 1; xw--) {
              let sw = xw == ww.parents.length ? ww.tile : ww.parents[xw].tile;
              sw instanceof Nx && dw.push(sw.mark)
            }
            return dw
          }(this.old),
          Kw = this.openMarks;
        this.old.advance(ww, xw ? 1 : -1, {
          skip: (ww, dw, xw) => {
            if (ww.isWidget())
              if (this.openWidget) this.builder.continueWidget(xw - dw);
              else {
                let ow = xw > 0 || dw < ww.length ? yx.of(ww.widget, this.view, xw - dw, 496 & ww.flags, this.cache.maybeReuse(ww)) : this.cache.reuse(ww);
                256 & ow.flags ? (ow.flags &= -2, this.builder.addBlockWidget(ow)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(ow, sw, Kw), Kw = sw.length)
              }
            else if (ww.isText()) this.builder.ensureLine(null), dw || xw != ww.length || this.cache.reused.has(ww) ? (this.cache.add(ww), this.builder.addText(ww.text.slice(dw, xw), sw, Kw)) : this.builder.addText(ww.text, sw, Kw, this.cache.reuse(ww)), Kw = sw.length;
            else if (ww.isLine()) ww.flags &= -2, this.cache.reused.set(ww, 1), this.builder.addLine(ww);
            else if (ww instanceof Ex) this.cache.add(ww);
            else {
              if (!(ww instanceof Nx)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(ww, sw, Kw), this.cache.reused.set(ww, 1), Kw = sw.length
            }
            this.openWidget = !1
          },
          enter: ww => {
            ww.isLine() ? this.builder.addLineStart(ww.attrs, this.cache.maybeReuse(ww)) : (this.cache.add(ww), ww instanceof Nx && sw.unshift(ww.mark)), this.openWidget = !1
          },
          leave: ww => {
            ww.isLine() ? sw.length && (sw.length = Kw = 0) : ww instanceof Nx && (sw.shift(), Kw = Math.min(Kw, sw.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(ww)
      }
      emit(ww, dw) {
        let xw = null,
          Kw = this.builder,
          ow = 0,
          vw = sw.x.spans(this.Nd, ww, dw, {
            point: (ww, dw, sw, vw, Ow, Ww) => {
              if (sw instanceof hw) {
                if (this.disallowBlockEffectsFor[Ww]) {
                  if (sw.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (dw > this.view.state.doc.lineAt(ww).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (ow = vw.length, Ow > vw.length) Kw.continueWidget(dw - ww);
                else {
                  let ow = sw.widget || (sw.block ? qx.block : qx.inline),
                    Ww = function(ww) {
                      let dw = ww.isReplace ? (ww.startSide < 0 ? 64 : 0) | (ww.endSide > 0 ? 128 : 0) : ww.startSide > 0 ? 32 : 16;
                      ww.block && (dw |= 256);
                      return dw
                    }(sw),
                    Sw = this.cache.findWidget(ow, dw - ww, Ww) || yx.of(ow, this.view, dw - ww, Ww);
                  sw.block ? (sw.startSide > 0 && Kw.addLineStartIfNotCovered(xw), Kw.addBlockWidget(Sw)) : (Kw.ensureLine(xw), Kw.addInlineWidget(Sw, vw, Ow))
                }
                xw = null
              } else xw = function(ww, dw) {
                let xw = dw.spec.attributes,
                  sw = dw.spec.class;
                if (!xw && !sw) return ww;
                ww || (ww = {
                  class: "cm-line"
                });
                xw && Ew(xw, ww);
                sw && (ww.class += " " + sw);
                return ww
              }(xw, sw);
              dw > ww && this.text.skip(dw - ww)
            },
            span: (ww, dw, sw, ow) => {
              for (let vw = ww; vw < dw;) {
                let Ow = this.text.next(Math.min(512, dw - vw));
                null == Ow ? (Kw.addLineStartIfNotCovered(xw), Kw.addBreak(), vw++) : (Kw.ensureLine(xw), Kw.addText(Ow, sw, vw == ww ? ow : sw.length), vw += Ow.length), xw = null
              }
            }
          });
        Kw.addLineStartIfNotCovered(xw), this.openWidget = vw > ow, this.openMarks = vw
      }
      forward(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        dw - ww <= 10 ? this.old.advance(dw - ww, xw, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(dw - ww - 10, -1), this.old.advance(5, xw, this.reuseWalker))
      }
      getCompositionContext(ww) {
        let dw = [],
          xw = null;
        for (let sw = ww.parentNode;; sw = sw.parentNode) {
          let ww = Yx.get(sw);
          if (sw == this.view.contentDOM) break;
          ww instanceof Nx ? dw.push(ww) : (null === ww || void 0 === ww ? void 0 : ww.isLine()) ? xw = ww : ww instanceof nx || ("DIV" != sw.nodeName || xw || sw == this.view.contentDOM ? xw || dw.push(Nx.of(new Aw({
            tagName: sw.nodeName.toLowerCase(),
            attributes: Tw(sw)
          }), sw)) : xw = new Vx(sw, jx))
        }
        return {
          line: xw,
          marks: dw
        }
      }
    }

    function Ax(ww, dw) {
      let xw = ww => {
        for (let sw of ww.children)
          if ((dw ? sw.isText() : sw.length) || xw(sw)) return !0;
        return !1
      };
      return xw(ww)
    }
    const jx = {
      class: "cm-line"
    };

    function hx(ww) {
      let dw = Yx.get(ww);
      return dw && dw.setDOM(ww.cloneNode()), ww
    }
    class qx extends Uw {
      constructor(ww) {
        super(), this.tag = ww
      }
      eq(ww) {
        return ww.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(ww) {
        return ww.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    qx.inline = new qx("span"), qx.block = new qx("div");
    const ux = new class extends Uw {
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
    class rx {
      constructor(ww) {
        this.view = ww, this.Nd = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = aw.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new Mx(ww, ww.contentDOM), this.updateInner([new bx(0, 0, 0, ww.state.doc.length)], null)
      }
      update(ww) {
        var dw;
        let xw = ww.changedRanges;
        this.minWidth > 0 && xw.length && (xw.every((ww => {
          let {
            fromA: dw,
            toA: xw
          } = ww;
          return xw < this.minWidthFrom || dw > this.minWidthTo
        })) ? (this.minWidthFrom = ww.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = ww.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(ww);
        let Kw = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (dw = this.domChanged) || void 0 === dw ? void 0 : dw.newSel) ? Kw = this.domChanged.newSel.head : function(ww, dw) {
          let xw = !1;
          dw && ww.iterChangedRanges(((ww, sw) => {
            ww < dw.to && sw > dw.from && (xw = !0)
          }));
          return xw
        }(ww.changes, this.hasComposition) || ww.selectionSet || (Kw = ww.state.selection.main.head));
        let ow = Kw > -1 ? function(ww, dw, xw) {
          let sw = kx(ww, xw);
          if (!sw) return null;
          let {
            node: Kw,
            from: ow,
            to: vw
          } = sw, Ow = Kw.nodeValue;
          if (/[\n\r]/.test(Ow)) return null;
          if (ww.state.doc.sliceString(sw.from, sw.to) != Ow) return null;
          let Ww = dw.invertedDesc;
          return {
            range: new bx(Ww.mapPos(ow), Ww.mapPos(vw), ow, vw),
            text: Kw
          }
        }(this.view, ww.changes, Kw) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: dw,
            to: sw
          } = this.hasComposition;
          xw = new bx(dw, sw, ww.changes.mapPos(dw, -1), ww.changes.mapPos(sw, 1)).addToSet(xw.slice())
        }
        this.hasComposition = ow ? {
          from: ow.range.fromB,
          to: ow.range.toB
        } : null, (yw.ie || yw.chrome) && !ow && ww && ww.state.doc.lines != ww.startState.doc.lines && (this.forceSelection = !0);
        let vw = this.Nd,
          Ow = this.blockWrappers;
        this.updateDeco();
        let Ww = function(ww, dw, xw) {
          let Kw = new Qx;
          return sw.x.compare(ww, dw, xw, Kw), Kw.changes
        }(vw, this.Nd, ww.changes);
        Ww.length && (xw = bx.extendWithRanges(xw, Ww));
        let Sw = function(ww, dw, xw) {
          let Kw = new Rx;
          return sw.x.compare(ww, dw, xw, Kw), Kw.changes
        }(Ow, this.blockWrappers, ww.changes);
        return Sw.length && (xw = bx.extendWithRanges(xw, Sw)), ow && !xw.some((ww => ww.fromA <= ow.range.fromA && ww.toA >= ow.range.toA)) && (xw = ow.range.addToSet(xw.slice())), !(2 & this.tile.flags && 0 == xw.length) && (this.updateInner(xw, ow), ww.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(ww, dw) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: xw
        } = this.view;
        xw.ignore((() => {
          if (dw || ww.length) {
            let xw = this.tile,
              sw = new ax(this.view, xw, this.blockWrappers, this.Nd, this.dynamicDecorationMap);
            dw && Yx.get(dw.text) && sw.cache.reused.set(Yx.get(dw.text), 2), this.tile = sw.run(ww, dw), lx(xw, sw.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let sw = yw.chrome || yw.ios ? {
            node: xw.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(sw), !sw || !sw.written && xw.selectionRange.focusNode == sw.node && this.tile.dom.contains(sw.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let sw = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let Kw of this.tile.children) Kw.isWidget() && Kw.widget instanceof zx && sw.push(Kw.dom);
        xw.updateGaps(sw)
      }
      updateEditContextFormatting(ww) {
        this.editContextFormatting = this.editContextFormatting.map(ww.changes);
        for (let dw of ww.transactions)
          for (let ww of dw.effects) ww.is(Fd) && (this.editContextFormatting = ww.value)
      }
      updateSelection() {
        let ww = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: dw
        } = this.tile, xw = this.view.root.activeElement, sw = xw == dw, Kw = !sw && !(this.view.state.facet(Xd) || dw.tabIndex > -1) && Qw(dw, this.view.observer.selectionRange) && !(xw && dw.contains(xw));
        if (!(sw || ww || Kw)) return;
        let ow = this.forceSelection;
        this.forceSelection = !1;
        let vw, Ow, Ww = this.view.state.selection.main;
        if (Ww.empty ? Ow = vw = this.inlineDOMNearPos(Ww.anchor, Ww.assoc || 1) : (Ow = this.inlineDOMNearPos(Ww.head, Ww.head == Ww.from ? 1 : -1), vw = this.inlineDOMNearPos(Ww.anchor, Ww.anchor == Ww.from ? 1 : -1)), yw.gecko && Ww.empty && !this.hasComposition && (1 == (Sw = vw).node.nodeType && Sw.node.firstChild && (0 == Sw.offset || "false" == Sw.node.childNodes[Sw.offset - 1].contentEditable) && (Sw.offset == Sw.node.childNodes.length || "false" == Sw.node.childNodes[Sw.offset].contentEditable))) {
          let ww = document.createTextNode("");
          this.view.observer.ignore((() => vw.node.insertBefore(ww, vw.node.childNodes[vw.offset] || null))), vw = Ow = new Sd(ww, 0), ow = !0
        }
        var Sw;
        let Cw = this.view.observer.selectionRange;
        !ow && Cw.focusNode && (zw(vw.node, vw.offset, Cw.anchorNode, Cw.anchorOffset) && zw(Ow.node, Ow.offset, Cw.focusNode, Cw.focusOffset) || this.suppressWidgetCursorChange(Cw, Ww)) || (this.view.observer.ignore((() => {
          yw.android && yw.chrome && dw.contains(Cw.focusNode) && function(ww, dw) {
            for (let xw = ww; xw && xw != dw; xw = xw.assignedSlot || xw.parentNode)
              if (1 == xw.nodeType && "false" == xw.contentEditable) return !0;
            return !1
          }(Cw.focusNode, dw) && (dw.blur(), dw.focus({
            preventScroll: !0
          }));
          let ww = lw(this.view.root);
          if (ww)
            if (Ww.empty) {
              if (yw.gecko) {
                let ww = (sw = vw.node, ow = vw.offset, 1 != sw.nodeType ? 0 : (ow && "false" == sw.childNodes[ow - 1].contentEditable ? 1 : 0) | (ow < sw.childNodes.length && "false" == sw.childNodes[ow].contentEditable ? 2 : 0));
                if (ww && 3 != ww) {
                  let dw = (1 == ww ? Od : Wd)(vw.node, vw.offset);
                  dw && (vw = new Sd(dw.node, dw.offset))
                }
              }
              ww.collapse(vw.node, vw.offset), null != Ww.bidiLevel && void 0 !== ww.caretBidiLevel && (ww.caretBidiLevel = Ww.bidiLevel)
            } else if (ww.extend) {
            ww.collapse(vw.node, vw.offset);
            try {
              ww.extend(Ow.node, Ow.offset)
            } catch (Sw) {}
          } else {
            let dw = document.createRange();
            Ww.anchor > Ww.head && ([vw, Ow] = [Ow, vw]), dw.setEnd(Ow.node, Ow.offset), dw.setStart(vw.node, vw.offset), ww.removeAllRanges(), ww.addRange(dw)
          } else;
          var sw, ow;
          Kw && this.view.root.activeElement == dw && (dw.blur(), xw && xw.focus())
        })), this.view.observer.setSelectionRange(vw, Ow)), this.impreciseAnchor = vw.precise ? null : new Sd(Cw.anchorNode, Cw.anchorOffset), this.impreciseHead = Ow.precise ? null : new Sd(Cw.focusNode, Cw.focusOffset)
      }
      suppressWidgetCursorChange(ww, dw) {
        return this.hasComposition && dw.empty && zw(ww.focusNode, ww.focusOffset, ww.anchorNode, ww.anchorOffset) && this.posFromDOM(ww.focusNode, ww.focusOffset) == dw.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: ww
        } = this, dw = ww.state.selection.main, xw = lw(ww.root), {
          anchorNode: sw,
          anchorOffset: Kw
        } = ww.observer.selectionRange;
        if (!xw || !dw.empty || !dw.assoc || !xw.modify) return;
        let ow = this.lineAt(dw.head, dw.assoc);
        if (!ow) return;
        let vw = ow.posAtStart;
        if (dw.head == vw || dw.head == vw + ow.length) return;
        let Ow = this.coordsAt(dw.head, -1),
          Ww = this.coordsAt(dw.head, 1);
        if (!Ow || !Ww || Ow.bottom > Ww.top) return;
        let Sw = this.domAtPos(dw.head + dw.assoc, dw.assoc);
        xw.collapse(Sw.node, Sw.offset), xw.modify("move", dw.assoc < 0 ? "forward" : "backward", "lineboundary"), ww.observer.readSelectionRange();
        let Cw = ww.observer.selectionRange;
        ww.docView.posFromDOM(Cw.anchorNode, Cw.anchorOffset) != dw.from && xw.collapse(sw, Kw)
      }
      posFromDOM(ww, dw) {
        let xw = this.tile.nearest(ww);
        if (!xw) return 2 & this.tile.dom.compareDocumentPosition(ww) ? 0 : this.view.state.doc.length;
        let sw = xw.posAtStart;
        if (!xw.isComposite()) return xw.isText() ? ww == xw.dom ? sw + dw : sw + (dw ? xw.length : 0) : sw;
        {
          let Kw;
          if (ww == xw.dom) Kw = xw.dom.childNodes[dw];
          else {
            let sw = 0 == Zw(ww) ? 0 : 0 == dw ? -1 : 1;
            for (;;) {
              let dw = ww.parentNode;
              if (dw == xw.dom) break;
              0 == sw && dw.firstChild != dw.lastChild && (sw = ww == dw.firstChild ? -1 : 1), ww = dw
            }
            Kw = sw < 0 ? ww : ww.nextSibling
          }
          if (Kw == xw.dom.firstChild) return sw;
          for (; Kw && !Yx.get(Kw);) Kw = Kw.nextSibling;
          if (!Kw) return sw + xw.length;
          for (let ww = 0, dw = sw;; ww++) {
            let sw = xw.children[ww];
            if (sw.dom == Kw) return dw;
            dw += sw.length + sw.breakAfter
          }
        }
      }
      domAtPos(ww, dw) {
        let {
          tile: xw,
          offset: sw
        } = this.tile.resolveBlock(ww, dw);
        return xw.isWidget() ? xw.domPosFor(ww, dw) : xw.domIn(sw, dw)
      }
      inlineDOMNearPos(ww, dw) {
        let xw, sw, Kw = -1,
          ow = !1,
          vw = -1,
          Ow = !1;
        return this.tile.blockTiles(((dw, Ww) => {
          if (dw.isWidget()) {
            if (32 & dw.flags && Ww >= ww) return !0;
            16 & dw.flags && (ow = !0)
          } else {
            let Sw = Ww + dw.length;
            if (Ww <= ww && (xw = dw, Kw = ww - Ww, ow = Sw < ww), Sw >= ww && !sw && (sw = dw, vw = ww - Ww, Ow = Ww > ww), Ww > ww && sw) return !0
          }
        })), xw || sw ? (ow && sw ? xw = null : Ow && xw && (sw = null), xw && dw < 0 || !sw ? xw.domIn(Kw, dw) : sw.domIn(vw, dw)) : this.domAtPos(ww, dw)
      }
      coordsAt(ww, dw) {
        let {
          tile: xw,
          offset: sw
        } = this.tile.resolveBlock(ww, dw);
        return xw.isWidget() ? xw.widget instanceof zx ? null : xw.coordsInWidget(sw, dw, !0) : xw.coordsIn(sw, dw)
      }
      lineAt(ww, dw) {
        let {
          tile: xw
        } = this.tile.resolveBlock(ww, dw);
        return xw.isLine() ? xw : null
      }
      coordsForChar(ww) {
        let {
          tile: dw,
          offset: xw
        } = this.tile.resolveBlock(ww, 1);
        if (!dw.isLine()) return null;
        return function ww(dw, xw) {
          if (dw.isComposite())
            for (let sw of dw.children) {
              if (sw.length >= xw) {
                let dw = ww(sw, xw);
                if (dw) return dw
              }
              if ((xw -= sw.length) < 0) break
            } else if (dw.isText() && xw < dw.length) {
              let ww = (0, sw.V)(dw.text, xw);
              if (ww == xw) return null;
              let Kw = Kd(dw.dom, xw, ww).getClientRects();
              for (let dw = 0; dw < Kw.length; dw++) {
                let ww = Kw[dw];
                if (dw == Kw.length - 1 || ww.top < ww.bottom && ww.left < ww.right) return ww
              }
            } return null
        }(dw, xw)
      }
      measureVisibleLineHeights(ww) {
        let dw = [],
          {
            from: xw,
            to: sw
          } = ww,
          Kw = this.view.contentDOM.clientWidth,
          ow = Kw > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          vw = -1,
          Ow = this.view.textDirection == Cd.LTR,
          Ww = 0,
          Sw = (ww, Cw, Hw) => {
            for (let bw = 0; bw < ww.children.length && !(Cw > sw); bw++) {
              let sw = ww.children[bw],
                mw = Cw + sw.length,
                Dw = sw.dom.getBoundingClientRect(),
                {
                  height: Yw
                } = Dw;
              if (Hw && !bw && (Ww += Dw.top - Hw.top), sw instanceof nx) mw > xw && Sw(sw, Cw, Dw);
              else if (Cw >= xw && (Ww > 0 && dw.push(-Ww), dw.push(Yw + Ww), Ww = 0, ow)) {
                let ww = sw.dom.lastChild,
                  dw = ww ? Rw(ww) : [];
                if (dw.length) {
                  let ww = dw[dw.length - 1],
                    xw = Ow ? ww.right - Dw.left : Dw.right - ww.left;
                  xw > vw && (vw = xw, this.minWidth = Kw, this.minWidthFrom = Cw, this.minWidthTo = mw)
                }
              }
              Hw && bw == ww.children.length - 1 && (Ww += Hw.bottom - Dw.bottom), Cw = mw + sw.breakAfter
            }
          };
        return Sw(this.tile, 0, null), dw
      }
      textDirectionAt(ww) {
        let {
          tile: dw
        } = this.tile.resolveBlock(ww, 1);
        return "rtl" == getComputedStyle(dw.dom).direction ? Cd.RTL : Cd.LTR
      }
      measureTextSize() {
        let ww = this.tile.blockTiles((ww => {
          if (ww.isLine() && ww.children.length && ww.length <= 20) {
            let dw, xw = 0;
            for (let sw of ww.children) {
              if (!sw.isText() || /[^ -~]/.test(sw.text)) return;
              let ww = Rw(sw.dom);
              if (1 != ww.length) return;
              xw += ww[0].width, dw = ww[0].height
            }
            if (xw) return {
              lineHeight: ww.dom.getBoundingClientRect().height,
              charWidth: xw / ww.length,
              textHeight: dw
            }
          }
        }));
        if (ww) return ww;
        let dw, xw, sw, Kw = document.createElement("div");
        return Kw.className = "cm-line", Kw.style.width = "99999px", Kw.style.position = "absolute", Kw.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(Kw);
          let ww = Rw(Kw.firstChild)[0];
          dw = Kw.getBoundingClientRect().height, xw = ww && ww.width ? ww.width / 27 : 7, sw = ww && ww.height ? ww.height : dw, Kw.remove()
        })), {
          lineHeight: dw,
          charWidth: xw,
          textHeight: sw
        }
      }
      computeBlockGapDeco() {
        let ww = [],
          dw = this.view.viewState;
        for (let xw = 0, sw = 0;; sw++) {
          let Kw = sw == dw.viewports.length ? null : dw.viewports[sw],
            ow = Kw ? Kw.from - 1 : this.view.state.doc.length;
          if (ow > xw) {
            let sw = (dw.lineBlockAt(ow).bottom - dw.lineBlockAt(xw).top) / this.view.scaleY;
            ww.push(aw.replace({
              widget: new zx(sw),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(xw, ow))
          }
          if (!Kw) break;
          xw = Kw.to + 1
        }
        return aw.set(ww)
      }
      updateDeco() {
        let ww = 1,
          dw = this.view.state.facet(sx).map((dw => (this.dynamicDecorationMap[ww++] = "function" == typeof dw) ? dw(this.view) : dw)),
          xw = !1,
          Kw = this.view.state.facet(ox).map(((ww, dw) => {
            let sw = "function" == typeof ww;
            return sw && (xw = !0), sw ? ww(this.view) : ww
          }));
        for (Kw.length && (this.dynamicDecorationMap[ww++] = xw, dw.push(sw.x.join(Kw))), this.Nd = [this.editContextFormatting, ...dw, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; ww < this.Nd.length;) this.dynamicDecorationMap[ww++] = !1;
        this.blockWrappers = this.view.state.facet(Kx).map((ww => "function" == typeof ww ? ww(this.view) : ww))
      }
      scrollIntoView(ww) {
        var dw;
        if (ww.isSnapshot) {
          let dw = this.view.viewState.lineBlockAt(ww.range.head);
          return this.view.scrollDOM.scrollTop = dw.top - ww.yMargin, void(this.view.scrollDOM.scrollLeft = ww.xMargin)
        }
        for (let Cw of this.view.state.facet(zd)) try {
          if (Cw(this.view, ww.range, ww)) return !0
        } catch (Sw) {
          Zd(this.view.state, Sw, "scroll handler")
        }
        let xw, {
            range: sw
          } = ww,
          Kw = this.coordsAt(sw.head, null !== (dw = sw.assoc) && void 0 !== dw ? dw : sw.empty ? 0 : sw.head > sw.anchor ? -1 : 1);
        if (!Kw) return;
        !sw.empty && (xw = this.coordsAt(sw.anchor, sw.anchor > sw.head ? -1 : 1)) && (Kw = {
          left: Math.min(Kw.left, xw.left),
          top: Math.min(Kw.top, xw.top),
          right: Math.max(Kw.right, xw.right),
          bottom: Math.max(Kw.bottom, xw.bottom)
        });
        let ow = Cx(this.view),
          vw = {
            left: Kw.left - ow.left,
            top: Kw.top - ow.top,
            right: Kw.right + ow.right,
            bottom: Kw.bottom + ow.bottom
          },
          {
            offsetWidth: Ow,
            offsetHeight: Ww
          } = this.view.scrollDOM;
        if (function(ww, dw, xw, sw, Kw, ow, vw, Ow) {
            let Ww = ww.ownerDocument,
              Sw = Ww.defaultView || window;
            for (let Cw = ww, Hw = !1; Cw && !Hw;)
              if (1 == Cw.nodeType) {
                let ww, bw = Cw == Ww.body,
                  mw = 1,
                  Dw = 1;
                if (bw) ww = Bw(Sw);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(Cw).position) && (Hw = !0), Cw.scrollHeight <= Cw.clientHeight && Cw.scrollWidth <= Cw.clientWidth) {
                    Cw = Cw.assignedSlot || Cw.parentNode;
                    continue
                  }
                  let dw = Cw.getBoundingClientRect();
                  ({
                    scaleX: mw,
                    scaleY: Dw
                  } = Lw(Cw, dw)), ww = {
                    left: dw.left,
                    right: dw.left + Cw.clientWidth * mw,
                    top: dw.top,
                    bottom: dw.top + Cw.clientHeight * Dw
                  }
                }
                let Yw = 0,
                  tw = 0;
                if ("nearest" == Kw) dw.top < ww.top + vw ? (tw = dw.top - (ww.top + vw), xw > 0 && dw.bottom > ww.bottom + tw && (tw = dw.bottom - ww.bottom + vw)) : dw.bottom > ww.bottom - vw && (tw = dw.bottom - ww.bottom + vw, xw < 0 && dw.top - tw < ww.top && (tw = dw.top - (ww.top + vw)));
                else {
                  let sw = dw.bottom - dw.top,
                    ow = ww.bottom - ww.top;
                  tw = ("center" == Kw && sw <= ow ? dw.top + sw / 2 - ow / 2 : "start" == Kw || "center" == Kw && xw < 0 ? dw.top - vw : dw.bottom - ow + vw) - ww.top
                }
                if ("nearest" == sw ? dw.left < ww.left + ow ? (Yw = dw.left - (ww.left + ow), xw > 0 && dw.right > ww.right + Yw && (Yw = dw.right - ww.right + ow)) : dw.right > ww.right - ow && (Yw = dw.right - ww.right + ow, xw < 0 && dw.left < ww.left + Yw && (Yw = dw.left - (ww.left + ow))) : Yw = ("center" == sw ? dw.left + (dw.right - dw.left) / 2 - (ww.right - ww.left) / 2 : "start" == sw == Ow ? dw.left - ow : dw.right - (ww.right - ww.left) + ow) - ww.left, Yw || tw)
                  if (bw) Sw.scrollBy(Yw, tw);
                  else {
                    let ww = 0,
                      xw = 0;
                    if (tw) {
                      let ww = Cw.scrollTop;
                      Cw.scrollTop += tw / Dw, xw = (Cw.scrollTop - ww) * Dw
                    }
                    if (Yw) {
                      let dw = Cw.scrollLeft;
                      Cw.scrollLeft += Yw / mw, ww = (Cw.scrollLeft - dw) * mw
                    }
                    dw = {
                      left: dw.left - ww,
                      top: dw.top - xw,
                      right: dw.right - ww,
                      bottom: dw.bottom - xw
                    }, ww && Math.abs(ww - Yw) < 1 && (sw = "nearest"), xw && Math.abs(xw - tw) < 1 && (Kw = "nearest")
                  } if (bw) break;
                (dw.top < ww.top || dw.bottom > ww.bottom || dw.left < ww.left || dw.right > ww.right) && (dw = {
                  left: Math.max(dw.left, ww.left),
                  right: Math.min(dw.right, ww.right),
                  top: Math.max(dw.top, ww.top),
                  bottom: Math.min(dw.bottom, ww.bottom)
                }), Cw = Cw.assignedSlot || Cw.parentNode
              } else {
                if (11 != Cw.nodeType) break;
                Cw = Cw.host
              }
          }(this.view.scrollDOM, vw, sw.head < sw.anchor ? -1 : 1, ww.x, ww.y, Math.max(Math.min(ww.xMargin, Ow), -Ow), Math.max(Math.min(ww.yMargin, Ww), -Ww), this.view.textDirection == Cd.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (Kw.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || Kw.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let ww = this.view.docView.lineAt(sw.head, 1);
          ww && ww.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(ww) {
        let dw = ww => ww.isWidget() || ww.children.some(dw);
        return dw(this.tile.resolveBlock(ww, 1).tile)
      }
      destroy() {
        lx(this.tile)
      }
    }

    function lx(ww, dw) {
      let xw = null === dw || void 0 === dw ? void 0 : dw.get(ww);
      if (1 != xw) {
        null == xw && ww.destroy();
        for (let xw of ww.children) lx(xw, dw)
      }
    }

    function kx(ww, dw) {
      let xw = ww.observer.selectionRange;
      if (!xw.focusNode) return null;
      let sw = Od(xw.focusNode, xw.focusOffset),
        Kw = Wd(xw.focusNode, xw.focusOffset),
        ow = sw || Kw;
      if (Kw && sw && Kw.node != sw.node) {
        let dw = Yx.get(Kw.node);
        if (!dw || dw.isText() && dw.text != Kw.node.nodeValue) ow = Kw;
        else if (ww.docView.lastCompositionAfterCursor) {
          let ww = Yx.get(sw.node);
          !ww || ww.isText() && ww.text != sw.node.nodeValue || (ow = Kw)
        }
      }
      if (ww.docView.lastCompositionAfterCursor = ow != sw, !ow) return null;
      let vw = dw - ow.offset;
      return {
        from: vw,
        to: vw + ow.node.nodeValue.length,
        node: ow.node
      }
    }
    let Qx = class {
      constructor() {
        this.changes = []
      }
      compareRange(ww, dw) {
        uw(ww, dw, this.changes)
      }
      comparePoint(ww, dw) {
        uw(ww, dw, this.changes)
      }
      boundChange(ww) {
        uw(ww, ww, this.changes)
      }
    };
    class Rx {
      constructor() {
        this.changes = []
      }
      compareRange(ww, dw) {
        uw(ww, dw, this.changes)
      }
      comparePoint() {}
      boundChange(ww) {
        uw(ww, ww, this.changes)
      }
    }
    class zx extends Uw {
      constructor(ww) {
        super(), this.height = ww
      }
      toDOM() {
        let ww = document.createElement("div");
        return ww.className = "cm-gap", this.updateDOM(ww), ww
      }
      eq(ww) {
        return ww.height == this.height
      }
      updateDOM(ww) {
        return ww.style.height = this.height + "px", !0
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

    function ex(ww, dw, xw) {
      let sw = ww.lineBlockAt(dw);
      if (Array.isArray(sw.type)) {
        let ww;
        for (let Kw of sw.type) {
          if (Kw.from > dw) break;
          if (!(Kw.to < dw)) {
            if (Kw.from < dw && Kw.to > dw) return Kw;
            ww && (Kw.type != iw.Text || ww.type == Kw.type && !(xw < 0 ? Kw.from < dw : Kw.to > dw)) || (ww = Kw)
          }
        }
        return ww || sw
      }
      return sw
    }

    function Gx(ww, dw, xw, sw) {
      let Kw = ww.state.doc.lineAt(dw.head),
        ow = ww.bidiSpans(Kw),
        vw = ww.textDirectionAt(Kw.from);
      for (let Ow = dw, Ww = null;;) {
        let dw = pd(Kw, ow, vw, Ow, xw),
          Sw = Jd;
        if (!dw) {
          if (Kw.number == (xw ? ww.state.doc.lines : 1)) return Ow;
          Sw = "\n", Kw = ww.state.doc.line(Kw.number + (xw ? 1 : -1)), ow = ww.bidiSpans(Kw), dw = ww.visualLineSide(Kw, !xw)
        }
        if (Ww) {
          if (!Ww(Sw)) return Ow
        } else {
          if (!sw) return dw;
          Ww = sw(Sw)
        }
        Ow = dw
      }
    }

    function Fx(ww, dw, xw) {
      for (;;) {
        let sw = 0;
        for (let Kw of ww) Kw.between(dw - 1, dw + 1, ((ww, Kw, ow) => {
          if (dw > ww && dw < Kw) {
            let ow = sw || xw || (dw - ww < Kw - dw ? -1 : 1);
            dw = ow < 0 ? ww : Kw, sw = ow
          }
        }));
        if (!sw) return dw
      }
    }

    function Zx(ww, dw) {
      let xw = null;
      for (let Kw = 0; Kw < dw.Fb.length; Kw++) {
        let ow = dw.Fb[Kw],
          vw = null;
        if (ow.empty) {
          let dw = Fx(ww, ow.from, 0);
          dw != ow.from && (vw = sw.k.cursor(dw, -1))
        } else {
          let dw = Fx(ww, ow.from, -1),
            xw = Fx(ww, ow.to, 1);
          dw == ow.from && xw == ow.to || (vw = sw.k.range(ow.from == ow.anchor ? dw : xw, ow.from == ow.head ? dw : xw))
        }
        vw && (xw || (xw = dw.Fb.slice()), xw[Kw] = vw)
      }
      return xw ? sw.k.create(xw, dw.mainIndex) : dw
    }

    function Xx(ww, dw, xw) {
      let Kw = Fx(ww.state.facet(vx).map((dw => dw(ww))), xw.from, dw.head > xw.from ? -1 : 1);
      return Kw == xw.from ? xw : sw.k.cursor(Kw, Kw < xw.from ? 1 : -1)
    }
    class Bx {
      constructor(ww, dw) {
        this.pos = ww, this.assoc = dw
      }
    }

    function Lx(ww, dw, xw, Kw) {
      let ow, vw = ww.contentDOM.getBoundingClientRect(),
        Ow = vw.top + ww.viewState.paddingTop,
        {
          x: Ww,
          y: Sw
        } = dw,
        Cw = Sw - Ow;
      for (;;) {
        if (Cw < 0) return new Bx(0, 1);
        if (Cw > ww.viewState.docHeight) return new Bx(ww.state.doc.length, -1);
        if (ow = ww.elementAtHeight(Cw), null == Kw) break;
        if (ow.type == iw.Text) {
          if (Kw < 0 ? ow.to < ww.viewport.from : ow.from > ww.viewport.to) break;
          let dw = ww.docView.coordsAt(Kw < 0 ? ow.from : ow.to, Kw > 0 ? -1 : 1);
          if (dw && (Kw < 0 ? dw.top <= Cw + Ow : dw.bottom >= Cw + Ow)) break
        }
        let dw = ww.viewState.heightOracle.textHeight / 2;
        Cw = Kw > 0 ? ow.bottom + dw : ow.top - dw
      }
      if (ww.viewport.from >= ow.to || ww.viewport.to <= ow.from) {
        if (xw) return null;
        if (ow.type == iw.Text) {
          let dw = function(ww, dw, xw, Kw, ow) {
            let vw = Math.round((Kw - dw.left) * ww.defaultCharacterWidth);
            if (ww.lineWrapping && xw.height > 1.5 * ww.defaultLineHeight) {
              let dw = ww.viewState.heightOracle.textHeight;
              vw += Math.floor((ow - xw.top - .5 * (ww.defaultLineHeight - dw)) / dw) * ww.viewState.heightOracle.lineLength
            }
            let Ow = ww.state.sliceDoc(xw.from, xw.to);
            return xw.from + (0, sw.Y)(Ow, vw, ww.state.tabSize)
          }(ww, vw, ow, Ww, Sw);
          return new Bx(dw, dw == ow.from ? 1 : -1)
        }
      }
      if (ow.type != iw.Text) return Cw < (ow.top + ow.bottom) / 2 ? new Bx(ow.from, 1) : new Bx(ow.to, -1);
      let Hw = ww.docView.lineAt(ow.from, 2);
      return Hw && Hw.length == ow.length || (Hw = ww.docView.lineAt(ow.from, -2)), new gx(ww, Ww, Sw, ww.textDirectionAt(ow.from)).scanTile(Hw, ow.from)
    }
    class gx {
      constructor(ww, dw, xw, sw) {
        this.view = ww, this.x = dw, this.y = xw, this.baseDir = sw, this.line = null, this.spans = null
      }
      bidiSpansAt(ww) {
        return (!this.line || this.line.from > ww || this.line.to < ww) && (this.line = this.view.state.doc.lineAt(ww), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(ww, dw) {
        let {
          line: xw,
          spans: sw
        } = this.bidiSpansAt(ww);
        return sw[Vd.find(sw, ww - xw.from, -1, dw)].level == this.baseDir
      }
      dirAt(ww, dw) {
        let {
          line: xw,
          spans: sw
        } = this.bidiSpansAt(ww);
        return sw[Vd.find(sw, ww - xw.from, -1, dw)].dir
      }
      bidiIn(ww, dw) {
        let {
          spans: xw,
          line: sw
        } = this.bidiSpansAt(ww);
        return xw.length > 1 || xw.length && (xw[0].level != this.baseDir || xw[0].to + sw.from < dw)
      }
      scan(ww, dw) {
        let xw, sw, Kw, ow = 0,
          vw = ww.length - 1,
          Ow = new Set,
          Ww = this.bidiIn(ww[0], ww[vw]),
          Sw = -1,
          Cw = 1e9;
        ww: for (; ow < vw;) {
          let Hw = vw - ow,
            bw = ow + vw >> 1;
          dw: if (Ow.has(bw)) {
            let ww = ow + Math.floor(Math.random() * Hw);
            for (let dw = 0; dw < Hw; dw++) {
              if (!Ow.has(ww)) {
                bw = ww;
                break dw
              }
              ww++, ww == vw && (ww = ow)
            }
            break ww
          } Ow.add(bw);
          let mw = dw(bw);
          if (mw)
            for (let dw = 0; dw < mw.length; dw++) {
              let Ow = mw[dw],
                Hw = 0;
              if (!(0 == Ow.width && mw.length > 1)) {
                if (Ow.bottom < this.y)(!xw || xw.bottom < Ow.bottom) && (xw = Ow), Hw = 1;
                else if (Ow.top > this.y)(!sw || sw.top > Ow.top) && (sw = Ow), Hw = -1;
                else {
                  let ww = Ow.left > this.x ? this.x - Ow.left : Ow.right < this.x ? this.x - Ow.right : 0,
                    dw = Math.abs(ww);
                  dw < Cw && (Sw = bw, Cw = dw, Kw = Ow), ww && (Hw = ww < 0 == (this.baseDir == Cd.LTR) ? -1 : 1)
                } - 1 != Hw || Ww && !this.baseDirAt(ww[bw], 1) ? 1 != Hw || Ww && !this.baseDirAt(ww[bw + 1], -1) || (ow = bw + 1) : vw = bw
              }
            }
        }
        if (!Kw) {
          let Kw = xw && (!sw || this.y - xw.bottom < sw.top - this.y) ? xw : sw;
          return this.y = (Kw.top + Kw.bottom) / 2, this.scan(ww, dw)
        }
        if (Cw) {
          if (xw && xw.bottom > Kw.top) return this.y = xw.bottom - 1, this.scan(ww, dw);
          if (sw && sw.top < Kw.bottom) return this.y = sw.top + 1, this.scan(ww, dw)
        }
        let Hw = (Ww ? this.dirAt(ww[Sw], 1) : this.baseDir) == Cd.LTR;
        return {
          i: Sw,
          after: this.x > (Kw.left + Kw.right) / 2 == Hw
        }
      }
      scanText(ww, dw) {
        let xw = [];
        for (let ow = 0; ow < ww.length; ow = (0, sw.V)(ww.text, ow)) xw.push(dw + ow);
        xw.push(dw + ww.length);
        let Kw = this.scan(xw, (sw => {
          let Kw = xw[sw] - dw,
            ow = xw[sw + 1] - dw;
          return Kd(ww.dom, Kw, ow).getClientRects()
        }));
        return Kw.after ? new Bx(xw[Kw.i + 1], -1) : new Bx(xw[Kw.i], 1)
      }
      scanTile(ww, dw) {
        if (!ww.length) return new Bx(dw, 1);
        if (1 == ww.children.length) {
          let xw = ww.children[0];
          if (xw.isText()) return this.scanText(xw, dw);
          if (xw.isComposite()) return this.scanTile(xw, dw)
        }
        let xw = [dw];
        for (let vw = 0, Ow = dw; vw < ww.children.length; vw++) xw.push(Ow += ww.children[vw].length);
        let sw = this.scan(xw, (dw => {
            let xw = ww.children[dw];
            return 48 & xw.flags ? null : (1 == xw.dom.nodeType ? xw.dom : Kd(xw.dom, 0, xw.length)).getClientRects()
          })),
          Kw = ww.children[sw.i],
          ow = xw[sw.i];
        return Kw.isText() ? this.scanText(Kw, ow) : Kw.isComposite() ? this.scanTile(Kw, ow) : sw.after ? new Bx(xw[sw.i + 1], -1) : new Bx(ow, 1)
      }
    }
    const ws = "\uffff";
    class ds {
      constructor(ww, dw) {
        this.points = ww, this.view = dw, this.text = "", this.lineSeparator = dw.state.facet(sw.l.lineSeparator)
      }
      append(ww) {
        this.text += ww
      }
      lineBreak() {
        this.text += ws
      }
      readRange(ww, dw) {
        if (!ww) return this;
        let xw = ww.parentNode;
        for (let sw = ww;;) {
          this.findPointBefore(xw, sw);
          let ww = this.text.length;
          this.readNode(sw);
          let Kw = Yx.get(sw),
            ow = sw.nextSibling;
          if (ow == dw) {
            (null === Kw || void 0 === Kw ? void 0 : Kw.breakAfter) && !ow && xw != this.view.contentDOM && this.lineBreak();
            break
          }
          let vw = Yx.get(ow);
          (Kw && vw ? Kw.breakAfter : (Kw ? Kw.breakAfter : Gw(sw)) || Gw(ow) && ("BR" != sw.nodeName || (null === Kw || void 0 === Kw ? void 0 : Kw.isWidget())) && this.text.length > ww) && !ss(ow, dw) && this.lineBreak(), sw = ow
        }
        return this.findPointBefore(xw, dw), this
      }
      readTextNode(ww) {
        let dw = ww.nodeValue;
        for (let xw of this.points) xw.node == ww && (xw.pos = this.text.length + Math.min(xw.offset, dw.length));
        for (let xw = 0, sw = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let Kw, ow = -1,
            vw = 1;
          if (this.lineSeparator ? (ow = dw.indexOf(this.lineSeparator, xw), vw = this.lineSeparator.length) : (Kw = sw.exec(dw)) && (ow = Kw.index, vw = Kw[0].length), this.append(dw.slice(xw, ow < 0 ? dw.length : ow)), ow < 0) break;
          if (this.lineBreak(), vw > 1)
            for (let dw of this.points) dw.node == ww && dw.pos > this.text.length && (dw.pos -= vw - 1);
          xw = ow + vw
        }
      }
      readNode(ww) {
        let dw = Yx.get(ww),
          xw = dw && dw.overrideDOMText;
        if (null != xw) {
          this.findPointInside(ww, xw.length);
          for (let ww = xw.iter(); !ww.next().done;) ww.lineBreak ? this.lineBreak() : this.append(ww.value)
        } else 3 == ww.nodeType ? this.readTextNode(ww) : "BR" == ww.nodeName ? ww.nextSibling && this.lineBreak() : 1 == ww.nodeType && this.readRange(ww.firstChild, null)
      }
      findPointBefore(ww, dw) {
        for (let xw of this.points) xw.node == ww && ww.childNodes[xw.offset] == dw && (xw.pos = this.text.length)
      }
      findPointInside(ww, dw) {
        for (let xw of this.points)(3 == ww.nodeType ? xw.node == ww : ww.contains(xw.node)) && (xw.pos = this.text.length + (xs(ww, xw.node, xw.offset) ? dw : 0))
      }
    }

    function xs(ww, dw, xw) {
      for (;;) {
        if (!dw || xw < Zw(dw)) return !1;
        if (dw == ww) return !0;
        xw = ew(dw) + 1, dw = dw.parentNode
      }
    }

    function ss(ww, dw) {
      let xw;
      for (; ww != dw && ww; ww = ww.nextSibling) {
        let dw = Yx.get(ww);
        if (!(null === dw || void 0 === dw ? void 0 : dw.isWidget())) return !1;
        dw && (xw || (xw = [])).push(dw)
      }
      if (xw)
        for (let sw of xw) {
          let ww = sw.overrideDOMText;
          if (null === ww || void 0 === ww ? void 0 : ww.length) return !1
        }
      return !0
    }
    class Ks {
      constructor(ww, dw) {
        this.node = ww, this.offset = dw, this.pos = -1
      }
    }
    class os {
      constructor(ww, dw, xw, Kw) {
        this.typeOver = Kw, this.bounds = null, this.text = "", this.domChanged = dw > -1;
        let {
          impreciseHead: ow,
          impreciseAnchor: vw
        } = ww.docView, Ow = ww.state.selection;
        if (ww.state.readOnly && dw > -1) this.newSel = null;
        else if (dw > -1 && (this.bounds = vs(ww.docView.tile, dw, xw, 0))) {
          let dw = ow || vw ? [] : function(ww) {
              let dw = [];
              if (ww.root.activeElement != ww.contentDOM) return dw;
              let {
                anchorNode: xw,
                anchorOffset: sw,
                focusNode: Kw,
                focusOffset: ow
              } = ww.observer.selectionRange;
              xw && (dw.push(new Ks(xw, sw)), Kw == xw && ow == sw || dw.push(new Ks(Kw, ow)));
              return dw
            }(ww),
            xw = new ds(dw, ww);
          xw.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = xw.text, this.newSel = function(ww, dw) {
            if (0 == ww.length) return null;
            let xw = ww[0].pos,
              Kw = 2 == ww.length ? ww[1].pos : xw;
            return xw > -1 && Kw > -1 ? sw.k.single(xw + dw, Kw + dw) : null
          }(dw, this.bounds.from)
        } else {
          let dw = ww.observer.selectionRange,
            xw = ow && ow.node == dw.focusNode && ow.offset == dw.focusOffset || !kw(ww.contentDOM, dw.focusNode) ? Ow.main.head : ww.docView.posFromDOM(dw.focusNode, dw.focusOffset),
            Kw = vw && vw.node == dw.anchorNode && vw.offset == dw.anchorOffset || !kw(ww.contentDOM, dw.anchorNode) ? Ow.main.anchor : ww.docView.posFromDOM(dw.anchorNode, dw.anchorOffset),
            Ww = ww.viewport;
          if ((yw.ios || yw.chrome) && Ow.main.empty && xw != Kw && (Ww.from > 0 || Ww.to < ww.state.doc.length)) {
            let dw = Math.min(xw, Kw),
              sw = Math.max(xw, Kw),
              ow = Ww.from - dw,
              vw = Ww.to - sw;
            0 != ow && 1 != ow && 0 != dw || 0 != vw && -1 != vw && sw != ww.state.doc.length || (xw = 0, Kw = ww.state.doc.length)
          }
          if (ww.inputState.composing > -1 && Ow.Fb.length > 1) this.newSel = Ow.replaceRange(sw.k.range(Kw, xw));
          else if (ww.lineWrapping && Kw == xw && (!Ow.main.empty || Ow.main.head != xw) && ww.inputState.lastTouchTime > Date.now() - 100) {
            let dw = ww.coordsAtPos(xw, -1),
              Kw = 0;
            dw && (Kw = ww.inputState.lastTouchY <= dw.bottom ? -1 : 1), this.newSel = sw.k.create([sw.k.cursor(xw, Kw)])
          } else this.newSel = sw.k.single(Kw, xw)
        }
      }
    }

    function vs(ww, dw, xw, sw) {
      if (ww.isComposite()) {
        let Kw = -1,
          ow = -1,
          vw = -1,
          Ow = -1;
        for (let Ww = 0, Sw = sw, Cw = sw; Ww < ww.children.length; Ww++) {
          let sw = ww.children[Ww],
            Hw = Sw + sw.length;
          if (Sw < dw && Hw > xw) return vs(sw, dw, xw, Sw);
          if (Hw >= dw && -1 == Kw && (Kw = Ww, ow = Sw), Sw > xw && sw.dom.parentNode == ww.dom) {
            vw = Ww, Ow = Cw;
            break
          }
          Cw = Hw, Sw = Hw + sw.breakAfter
        }
        return {
          from: ow,
          to: Ow < 0 ? sw + ww.length : Ow,
          startDOM: (Kw ? ww.children[Kw - 1].dom.nextSibling : null) || ww.dom.firstChild,
          endDOM: vw < ww.children.length && vw >= 0 ? ww.children[vw].dom : null
        }
      }
      return ww.isText() ? {
        from: sw,
        to: sw + ww.length,
        startDOM: ww.dom,
        endDOM: ww.dom.nextSibling
      } : null
    }

    function Os(ww, dw) {
      let xw, {
          newSel: Kw
        } = dw,
        {
          state: ow
        } = ww,
        vw = ow.selection.main,
        Ow = ww.inputState.lastKeyTime > Date.now() - 100 ? ww.inputState.lastKeyCode : -1;
      if (dw.bounds) {
        let {
          from: ww,
          to: Kw
        } = dw.bounds, Ww = vw.from, Sw = null;
        (8 === Ow || yw.android && dw.text.length < Kw - ww) && (Ww = vw.to, Sw = "end");
        let Cw, Hw, bw = ow.doc.sliceString(ww, Kw, ws);
        !vw.empty && vw.from >= ww && vw.to <= Kw && (dw.typeOver || bw != dw.text) && bw.slice(0, vw.from - ww) == dw.text.slice(0, vw.from - ww) && bw.slice(vw.to - ww) == dw.text.slice(Cw = dw.text.length - (bw.length - (vw.to - ww))) ? xw = {
          from: vw.from,
          to: vw.to,
          insert: sw.H.of(dw.text.slice(vw.from - ww, Cw).split(ws))
        } : (Hw = Ss(bw, dw.text, Ww - ww, Sw)) && (yw.chrome && 13 == Ow && Hw.toB == Hw.from + 2 && dw.text.slice(Hw.from, Hw.toB) == ws + ws && Hw.toB--, xw = {
          from: ww + Hw.from,
          to: ww + Hw.toA,
          insert: sw.H.of(dw.text.slice(Hw.from, Hw.toB).split(ws))
        })
      } else Kw && (!ww.hasFocus && ow.facet(Xd) || Cs(Kw, vw)) && (Kw = null);
      if (!xw && !Kw) return !1;
      if ((yw.mac || yw.android) && xw && xw.from == xw.to && xw.from == vw.head - 1 && /^\. ?$/.test(xw.insert.toString()) && "off" == ww.contentDOM.getAttribute("autocorrect") ? (Kw && 2 == xw.insert.length && (Kw = sw.k.single(Kw.main.anchor - 1, Kw.main.head - 1)), xw = {
          from: xw.from,
          to: xw.to,
          insert: sw.H.of([xw.insert.toString().replace(".", " ")])
        }) : ow.doc.lineAt(vw.from).to < vw.to && ww.docView.lineHasWidget(vw.to) && ww.inputState.insertingTextAt > Date.now() - 50 ? xw = {
          from: vw.from,
          to: vw.to,
          insert: ow.toText(ww.inputState.insertingText)
        } : yw.chrome && xw && xw.from == xw.to && xw.from == vw.head && "\n " == xw.insert.toString() && ww.lineWrapping && (Kw && (Kw = sw.k.single(Kw.main.anchor - 1, Kw.main.head - 1)), xw = {
          from: vw.from,
          to: vw.to,
          insert: sw.H.of([" "])
        }), xw) return Ws(ww, xw, Kw, Ow);
      if (Kw && !Cs(Kw, vw)) {
        let dw = !1,
          xw = "select";
        return ww.inputState.lastSelectionTime > Date.now() - 50 && ("select" == ww.inputState.lastSelectionOrigin && (dw = !0), xw = ww.inputState.lastSelectionOrigin, "select.pointer" == xw && (Kw = Zx(ow.facet(vx).map((dw => dw(ww))), Kw))), ww.dispatch({
          selection: Kw,
          scrollIntoView: dw,
          userEvent: xw
        }), !0
      }
      return !1
    }

    function Ws(ww, dw, xw) {
      let Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (yw.ios && ww.inputState.flushIOSKey(dw)) return !0;
      let ow = ww.state.selection.main;
      if (yw.android && (dw.to == ow.to && (dw.from == ow.from || dw.from == ow.from - 1 && " " == ww.state.sliceDoc(dw.from, ow.from)) && 1 == dw.insert.length && 2 == dw.insert.lines && od(ww.contentDOM, "Enter", 13) || (dw.from == ow.from - 1 && dw.to == ow.to && 0 == dw.insert.length || 8 == Kw && dw.insert.length < dw.to - dw.from && dw.to > ow.head) && od(ww.contentDOM, "Backspace", 8) || dw.from == ow.from && dw.to == ow.to + 1 && 0 == dw.insert.length && od(ww.contentDOM, "Delete", 46))) return !0;
      let vw, Ow = dw.insert.toString();
      ww.inputState.composing >= 0 && ww.inputState.composing++;
      let Ww = () => vw || (vw = function(ww, dw, xw) {
        let Kw, ow = ww.state,
          vw = ow.selection.main,
          Ow = -1;
        if (dw.from == dw.to && dw.from < vw.from || dw.from > vw.to) {
          let xw = dw.from < vw.from ? -1 : 1,
            sw = xw < 0 ? vw.from : vw.to,
            Kw = Fx(ow.facet(vx).map((dw => dw(ww))), sw, xw);
          dw.from == Kw && (Ow = Kw)
        }
        if (Ow > -1) Kw = {
          changes: dw,
          selection: sw.k.cursor(dw.from + dw.insert.length, -1)
        };
        else if (dw.from >= vw.from && dw.to <= vw.to && dw.to - dw.from >= (vw.to - vw.from) / 3 && (!xw || xw.main.empty && xw.main.from == dw.from + dw.insert.length) && ww.inputState.composing < 0) {
          let xw = vw.from < dw.from ? ow.sliceDoc(vw.from, dw.from) : "",
            sw = vw.to > dw.to ? ow.sliceDoc(dw.to, vw.to) : "";
          Kw = ow.replaceSelection(ww.state.toText(xw + dw.insert.sliceString(0, void 0, ww.state.lineBreak) + sw))
        } else {
          let Ow = ow.changes(dw),
            Ww = xw && xw.main.to <= Ow.newLength ? xw.main : void 0;
          if (ow.selection.Fb.length > 1 && (ww.inputState.composing >= 0 || ww.inputState.compositionPendingChange) && dw.to <= vw.to + 10 && dw.to >= vw.to - 10) {
            let Sw, Cw = ww.state.sliceDoc(dw.from, dw.to),
              Hw = xw && kx(ww, xw.main.head);
            if (Hw) {
              let ww = dw.insert.length - (dw.to - dw.from);
              Sw = {
                from: Hw.from,
                to: Hw.to - ww
              }
            } else Sw = ww.state.doc.lineAt(vw.head);
            let bw = vw.to - dw.to;
            Kw = ow.changeByRange((xw => {
              if (xw.from == vw.from && xw.to == vw.to) return {
                changes: Ow,
                range: Ww || xw.map(Ow)
              };
              let Kw = xw.to - bw,
                Hw = Kw - Cw.length;
              if (ww.state.sliceDoc(Hw, Kw) != Cw || Kw >= Sw.from && Hw <= Sw.to) return {
                range: xw
              };
              let mw = ow.changes({
                  from: Hw,
                  to: Kw,
                  insert: dw.insert
                }),
                Dw = xw.to - vw.to;
              return {
                changes: mw,
                range: Ww ? sw.k.range(Math.max(0, Ww.anchor + Dw), Math.max(0, Ww.head + Dw)) : xw.map(mw)
              }
            }))
          } else Kw = {
            changes: Ow,
            selection: Ww && ow.selection.replaceRange(Ww)
          }
        }
        let Ww = "input.type";
        (ww.composing || ww.inputState.compositionPendingChange && ww.inputState.compositionEndedAt > Date.now() - 50) && (ww.inputState.compositionPendingChange = !1, Ww += ".compose", ww.inputState.compositionFirstChange && (Ww += ".start", ww.inputState.compositionFirstChange = !1));
        return ow.update(Kw, {
          userEvent: Ww,
          scrollIntoView: !0
        })
      }(ww, dw, xw));
      return ww.state.facet(ud).some((xw => xw(ww, dw.from, dw.to, Ow, Ww))) || ww.dispatch(Ww()), !0
    }

    function Ss(ww, dw, xw, sw) {
      let Kw = Math.min(ww.length, dw.length),
        ow = 0;
      for (; ow < Kw && ww.charCodeAt(ow) == dw.charCodeAt(ow);) ow++;
      if (ow == Kw && ww.length == dw.length) return null;
      let vw = ww.length,
        Ow = dw.length;
      for (; vw > 0 && Ow > 0 && ww.charCodeAt(vw - 1) == dw.charCodeAt(Ow - 1);) vw--, Ow--;
      if ("end" == sw) {
        xw -= vw + Math.max(0, ow - Math.min(vw, Ow)) - ow
      }
      if (vw < ow && ww.length < dw.length) {
        ow -= xw <= ow && xw >= vw ? ow - xw : 0, Ow = ow + (Ow - vw), vw = ow
      } else if (Ow < ow) {
        ow -= xw <= ow && xw >= Ow ? ow - xw : 0, vw = ow + (vw - Ow), Ow = ow
      }
      return {
        from: ow,
        toA: vw,
        toB: Ow
      }
    }

    function Cs(ww, dw) {
      return dw.head == ww.main.head && dw.anchor == ww.main.anchor
    }
    class Hs {
      setSelectionOrigin(ww) {
        this.lastSelectionOrigin = ww, this.lastSelectionTime = Date.now()
      }
      constructor(ww) {
        this.view = ww, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = ww.hasFocus, yw.safari && ww.contentDOM.addEventListener("input", (() => null)), yw.gecko && function(ww) {
          rs.has(ww) || (rs.add(ww), ww.addEventListener("copy", (() => {})), ww.addEventListener("cut", (() => {})))
        }(ww.contentDOM.ownerDocument)
      }
      handleEvent(ww) {
        (function(ww, dw) {
          if (!dw.bubbles) return !0;
          if (dw.defaultPrevented) return !1;
          for (let xw, sw = dw.target; sw != ww.contentDOM; sw = sw.parentNode)
            if (!sw || 11 == sw.nodeType || (xw = Yx.get(sw)) && xw.isWidget() && !xw.isHidden && xw.widget.ignoreEvent(dw)) return !1;
          return !0
        })(this.view, ww) && !this.ignoreDuringComposition(ww) && ("keydown" == ww.type && this.keydown(ww) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(ww.type, ww))) : this.runHandlers(ww.type, ww)))
      }
      runHandlers(ww, dw) {
        let xw = this.handlers[ww];
        if (xw) {
          for (let ww of xw.observers) ww(this.view, dw);
          for (let ww of xw.handlers) {
            if (dw.defaultPrevented) break;
            if (ww(this.view, dw)) {
              dw.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(ww) {
        let dw = ms(ww),
          xw = this.handlers,
          sw = this.view.contentDOM;
        for (let Kw in dw)
          if ("scroll" != Kw) {
            let ww = !dw[Kw].handlers.length,
              ow = xw[Kw];
            ow && ww != !ow.handlers.length && (sw.removeEventListener(Kw, this.handleEvent), ow = null), ow || sw.addEventListener(Kw, this.handleEvent, {
              passive: ww
            })
          } for (let Kw in xw) "scroll" == Kw || dw[Kw] || sw.removeEventListener(Kw, this.handleEvent);
        this.handlers = dw
      }
      keydown(ww) {
        if (this.lastKeyCode = ww.keyCode, this.lastKeyTime = Date.now(), 9 == ww.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != ww.keyCode && ts.indexOf(ww.keyCode) < 0 && (this.tabFocusMode = -1), yw.android && yw.chrome && !ww.synthetic && (13 == ww.keyCode || 8 == ww.keyCode)) return this.view.observer.delayAndroidKey(ww.key, ww.keyCode), !0;
        let dw;
        return !yw.ios || ww.synthetic || ww.altKey || ww.metaKey || ww.shiftKey || !((dw = Ds.find((dw => dw.keyCode == ww.keyCode))) && !ww.ctrlKey || Ys.indexOf(ww.key) > -1 && ww.ctrlKey) ? (229 != ww.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = dw || ww, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(ww) {
        let dw = this.pendingIOSKey;
        return !!dw && (!("Enter" == dw.key && ww && ww.from < ww.to && /^\S+$/.test(ww.insert.toString())) && (this.pendingIOSKey = void 0, od(this.view.contentDOM, dw.key, dw.keyCode, dw instanceof KeyboardEvent ? dw : void 0)))
      }
      ignoreDuringComposition(ww) {
        return !(!/^key/.test(ww.type) || ww.synthetic) && (this.composing > 0 || !!(yw.safari && !yw.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(ww) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = ww
      }
      update(ww) {
        this.view.observer.update(ww), this.mouseSelection && this.mouseSelection.update(ww), this.draggedContent && ww.docChanged && (this.draggedContent = this.draggedContent.map(ww.changes)), ww.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function bs(ww, dw) {
      return (xw, sw) => {
        try {
          return dw.call(ww, sw, xw)
        } catch (Kw) {
          Zd(xw.state, Kw)
        }
      }
    }

    function ms(ww) {
      let dw = Object.create(null);

      function xw(ww) {
        return dw[ww] || (dw[ww] = {
          observers: [],
          handlers: []
        })
      }
      for (let sw of ww) {
        let ww = sw.spec,
          dw = ww && ww.plugin.domEventHandlers,
          Kw = ww && ww.plugin.domEventObservers;
        if (dw)
          for (let ow in dw) {
            let ww = dw[ow];
            ww && xw(ow).handlers.push(bs(sw.value, ww))
          }
        if (Kw)
          for (let ow in Kw) {
            let ww = Kw[ow];
            ww && xw(ow).observers.push(bs(sw.value, ww))
          }
      }
      for (let sw in ns) xw(sw).handlers.push(ns[sw]);
      for (let sw in Vs) xw(sw).observers.push(Vs[sw]);
      return dw
    }
    const Ds = [{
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
      Ys = "dthko",
      ts = [16, 17, 18, 20, 91, 92, 224, 225];

    function cs(ww) {
      return .7 * Math.max(0, ww) + 8
    }
    class Ms {
      constructor(ww, dw, xw, Kw) {
        this.view = ww, this.startEvent = dw, this.style = xw, this.mustSelect = Kw, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = dw, this.scrollParents = gw(ww.contentDOM), this.atoms = ww.state.facet(vx).map((dw => dw(ww)));
        let ow = ww.contentDOM.ownerDocument;
        ow.addEventListener("mousemove", this.move = this.move.bind(this)), ow.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = dw.shiftKey, this.multiple = ww.state.facet(sw.l.allowMultipleSelections) && function(ww, dw) {
          let xw = ww.state.facet(Ud);
          return xw.length ? xw[0](dw) : yw.mac ? dw.metaKey : dw.ctrlKey
        }(ww, dw), this.dragging = !(! function(ww, dw) {
          let {
            main: xw
          } = ww.state.selection;
          if (xw.empty) return !1;
          let sw = lw(ww.root);
          if (!sw || 0 == sw.rangeCount) return !0;
          let Kw = sw.getRangeAt(0).getClientRects();
          for (let ow = 0; ow < Kw.length; ow++) {
            let ww = Kw[ow];
            if (ww.left <= dw.clientX && ww.right >= dw.clientX && ww.top <= dw.clientY && ww.bottom >= dw.clientY) return !0
          }
          return !1
        }(ww, dw) || 1 != Us(dw)) && null
      }
      start(ww) {
        !1 === this.dragging && this.select(ww)
      }
      move(ww) {
        if (0 == ww.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (dw = this.startEvent, xw = ww, Math.max(Math.abs(dw.clientX - xw.clientX), Math.abs(dw.clientY - xw.clientY)) < 10)) return;
        var dw, xw;
        this.select(this.lastEvent = ww);
        let sw = 0,
          Kw = 0,
          ow = 0,
          vw = 0,
          Ow = this.view.win.innerWidth,
          Ww = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: ow,
          right: Ow
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: vw,
          bottom: Ww
        } = this.scrollParents.y.getBoundingClientRect());
        let Sw = Cx(this.view);
        ww.clientX - Sw.left <= ow + 6 ? sw = -cs(ow - ww.clientX) : ww.clientX + Sw.right >= Ow - 6 && (sw = cs(ww.clientX - Ow)), ww.clientY - Sw.top <= vw + 6 ? Kw = -cs(vw - ww.clientY) : ww.clientY + Sw.bottom >= Ww - 6 && (Kw = cs(ww.clientY - Ww)), this.setScrollSpeed(sw, Kw)
      }
      up(ww) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || ww.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let ww = this.view.contentDOM.ownerDocument;
        ww.removeEventListener("mousemove", this.move), ww.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(ww, dw) {
        this.scrollSpeed = {
          x: ww,
          y: dw
        }, ww || dw ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: ww,
          y: dw
        } = this.scrollSpeed;
        ww && this.scrollParents.x && (this.scrollParents.x.scrollLeft += ww, ww = 0), dw && this.scrollParents.y && (this.scrollParents.y.scrollTop += dw, dw = 0), (ww || dw) && this.view.win.scrollBy(ww, dw), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(ww) {
        let {
          view: dw
        } = this, xw = Zx(this.atoms, this.style.get(ww, this.extend, this.multiple));
        !this.mustSelect && xw.eq(dw.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: xw,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(ww) {
        ww.transactions.some((ww => ww.isUserEvent("input.type"))) ? this.destroy() : this.style.update(ww) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const ns = Object.create(null),
      Vs = Object.create(null),
      Is = yw.ie && yw.ie_version < 15 || yw.ios && yw.webkit_version < 604;

    function Ns(ww, dw, xw) {
      for (let sw of ww.facet(dw)) xw = sw(xw, ww);
      return xw
    }

    function Ps(ww, dw) {
      dw = Ns(ww.state, ld, dw);
      let xw, {
          state: Kw
        } = ww,
        ow = 1,
        vw = Kw.toText(dw),
        Ow = vw.lines == Kw.selection.Fb.length;
      if (null != As && Kw.selection.Fb.every((ww => ww.empty)) && As == vw.toString()) {
        let ww = -1;
        xw = Kw.changeByRange((xw => {
          let Ww = Kw.doc.lineAt(xw.from);
          if (Ww.from == ww) return {
            range: xw
          };
          ww = Ww.from;
          let Sw = Kw.toText((Ow ? vw.line(ow++).text : dw) + Kw.lineBreak);
          return {
            changes: {
              from: Ww.from,
              insert: Sw
            },
            range: sw.k.cursor(xw.from + Sw.length)
          }
        }))
      } else xw = Ow ? Kw.changeByRange((ww => {
        let dw = vw.line(ow++);
        return {
          changes: {
            from: ww.from,
            to: ww.to,
            insert: dw.text
          },
          range: sw.k.cursor(ww.from + dw.length)
        }
      })) : Kw.replaceSelection(vw);
      ww.dispatch(xw, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function ys(ww, dw, xw, Kw) {
      if (1 == Kw) return sw.k.cursor(dw, xw);
      if (2 == Kw) return function(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Kw = ww.charCategorizer(dw),
          ow = ww.doc.lineAt(dw),
          vw = dw - ow.from;
        if (0 == ow.length) return sw.k.cursor(dw);
        0 == vw ? xw = 1 : vw == ow.length && (xw = -1);
        let Ow = vw,
          Ww = vw;
        xw < 0 ? Ow = (0, sw.V)(ow.text, vw, !1) : Ww = (0, sw.V)(ow.text, vw);
        let Sw = Kw(ow.text.slice(Ow, Ww));
        for (; Ow > 0;) {
          let ww = (0, sw.V)(ow.text, Ow, !1);
          if (Kw(ow.text.slice(ww, Ow)) != Sw) break;
          Ow = ww
        }
        for (; Ww < ow.length;) {
          let ww = (0, sw.V)(ow.text, Ww);
          if (Kw(ow.text.slice(Ww, ww)) != Sw) break;
          Ww = ww
        }
        return sw.k.range(Ow + ow.from, Ww + ow.from)
      }(ww.state, dw, xw);
      {
        let Kw = ww.docView.lineAt(dw, xw),
          ow = ww.state.doc.lineAt(Kw ? Kw.posAtEnd : dw),
          vw = Kw ? Kw.posAtStart : ow.from,
          Ow = Kw ? Kw.posAtEnd : ow.to;
        return Ow < ww.state.doc.length && Ow == ow.to && Ow++, sw.k.range(vw, Ow)
      }
    }
    Vs.scroll = ww => {
      ww.inputState.lastScrollTop = ww.scrollDOM.scrollTop, ww.inputState.lastScrollLeft = ww.scrollDOM.scrollLeft
    }, Vs.wheel = Vs.mousewheel = ww => {
      ww.inputState.lastWheelEvent = Date.now()
    }, ns.keydown = (ww, dw) => (ww.inputState.setSelectionOrigin("select"), 27 == dw.keyCode && 0 != ww.inputState.tabFocusMode && (ww.inputState.tabFocusMode = Date.now() + 2e3), !1), Vs.touchstart = (ww, dw) => {
      let xw = ww.inputState,
        sw = dw.targetTouches[0];
      xw.lastTouchTime = Date.now(), sw && (xw.lastTouchX = sw.clientX, xw.lastTouchY = sw.clientY), xw.setSelectionOrigin("select.pointer")
    }, Vs.touchmove = ww => {
      ww.inputState.setSelectionOrigin("select.pointer")
    }, ns.mousedown = (ww, dw) => {
      if (ww.observer.flush(), ww.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let xw = null;
      for (let sw of ww.state.facet(jd))
        if (xw = sw(ww, dw), xw) break;
      if (xw || 0 != dw.button || (xw = function(ww, dw) {
          let xw = ww.posAndSideAtCoords({
              x: dw.clientX,
              y: dw.clientY
            }, !1),
            Kw = Us(dw),
            ow = ww.state.selection;
          return {
            update(ww) {
              ww.docChanged && (xw.pos = ww.changes.mapPos(xw.pos), ow = ow.map(ww.changes))
            },
            get(dw, vw, Ow) {
              let Ww, Sw = ww.posAndSideAtCoords({
                  x: dw.clientX,
                  y: dw.clientY
                }, !1),
                Cw = ys(ww, Sw.pos, Sw.assoc, Kw);
              if (xw.pos != Sw.pos && !vw) {
                let dw = ys(ww, xw.pos, xw.assoc, Kw),
                  ow = Math.min(dw.from, Cw.from),
                  vw = Math.max(dw.to, Cw.to);
                Cw = ow < Cw.from ? sw.k.range(ow, vw, Cw.assoc) : sw.k.range(vw, ow, Cw.assoc)
              }
              return vw ? ow.replaceRange(ow.main.extend(Cw.from, Cw.to, Cw.assoc)) : Ow && 1 == Kw && ow.Fb.length > 1 && (Ww = function(ww, dw) {
                for (let xw = 0; xw < ww.Fb.length; xw++) {
                  let {
                    from: Kw,
                    to: ow
                  } = ww.Fb[xw];
                  if (Kw <= dw && ow >= dw) return sw.k.create(ww.Fb.slice(0, xw).concat(ww.Fb.slice(xw + 1)), ww.mainIndex == xw ? 0 : ww.mainIndex - (ww.mainIndex > xw ? 1 : 0))
                }
                return null
              }(ow, Sw.pos)) ? Ww : Ow ? ow.addRange(Cw) : sw.k.create([Cw])
            }
          }
        }(ww, dw)), xw) {
        let sw = !ww.hasFocus;
        ww.inputState.startMouseSelection(new Ms(ww, dw, xw, sw)), sw && ww.observer.ignore((() => {
          sd(ww.contentDOM);
          let dw = ww.root.activeElement;
          dw && !dw.contains(ww.contentDOM) && dw.blur()
        }));
        let Kw = ww.inputState.mouseSelection;
        if (Kw) return Kw.start(dw), !1 === Kw.dragging
      } else ww.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Es = yw.ie && yw.ie_version <= 11;
    let fs = null,
      ps = 0,
      Ts = 0;

    function Us(ww) {
      if (!Es) return ww.detail;
      let dw = fs,
        xw = Ts;
      return fs = ww, Ts = Date.now(), ps = !dw || xw > Date.now() - 400 && Math.abs(dw.clientX - ww.clientX) < 2 && Math.abs(dw.clientY - ww.clientY) < 2 ? (ps + 1) % 3 : 1
    }

    function as(ww, dw, xw, sw) {
      if (!(xw = Ns(ww.state, ld, xw))) return;
      let Kw = ww.posAtCoords({
          x: dw.clientX,
          y: dw.clientY
        }, !1),
        {
          draggedContent: ow
        } = ww.inputState,
        vw = sw && ow && function(ww, dw) {
          let xw = ww.state.facet(Ad);
          return xw.length ? xw[0](dw) : yw.mac ? !dw.altKey : !dw.ctrlKey
        }(ww, dw) ? {
          from: ow.from,
          to: ow.to
        } : null,
        Ow = {
          from: Kw,
          insert: xw
        },
        Ww = ww.state.changes(vw ? [vw, Ow] : Ow);
      ww.focus(), ww.dispatch({
        changes: Ww,
        selection: {
          anchor: Ww.mapPos(Kw, -1),
          head: Ww.mapPos(Kw, 1)
        },
        userEvent: vw ? "move.drop" : "input.drop"
      }), ww.inputState.draggedContent = null
    }
    ns.dragstart = (ww, dw) => {
      let {
        selection: {
          main: xw
        }
      } = ww.state;
      if (dw.target.draggable) {
        let Kw = ww.docView.tile.nearest(dw.target);
        if (Kw && Kw.isWidget()) {
          let ww = Kw.posAtStart,
            dw = ww + Kw.length;
          (ww >= xw.to || dw <= xw.from) && (xw = sw.k.range(ww, dw))
        }
      }
      let {
        inputState: Kw
      } = ww;
      return Kw.mouseSelection && (Kw.mouseSelection.dragging = !0), Kw.draggedContent = xw, dw.dataTransfer && (dw.dataTransfer.setData("Text", Ns(ww.state, kd, ww.state.sliceDoc(xw.from, xw.to))), dw.dataTransfer.effectAllowed = "copyMove"), !1
    }, ns.dragend = ww => (ww.inputState.draggedContent = null, !1), ns.drop = (ww, dw) => {
      if (!dw.dataTransfer) return !1;
      if (ww.state.readOnly) return !0;
      let xw = dw.dataTransfer.files;
      if (xw && xw.length) {
        let sw = Array(xw.length),
          Kw = 0,
          ow = () => {
            ++Kw == xw.length && as(ww, dw, sw.filter((ww => null != ww)).join(ww.state.lineBreak), !1)
          };
        for (let ww = 0; ww < xw.length; ww++) {
          let dw = new FileReader;
          dw.onerror = ow, dw.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(dw.result) || (sw[ww] = dw.result), ow()
          }, dw.readAsText(xw[ww])
        }
        return !0
      } {
        let xw = dw.dataTransfer.getData("Text");
        if (xw) return as(ww, dw, xw, !0), !0
      }
      return !1
    }, ns.paste = (ww, dw) => {
      if (ww.state.readOnly) return !0;
      ww.observer.flush();
      let xw = Is ? null : dw.clipboardData;
      return xw ? (Ps(ww, xw.getData("text/plain") || xw.getData("text/uri-list")), !0) : (function(ww) {
        let dw = ww.dom.parentNode;
        if (!dw) return;
        let xw = dw.appendChild(document.createElement("textarea"));
        xw.style.cssText = "position: fixed; left: -10000px; top: 10px", xw.focus(), setTimeout((() => {
          ww.focus(), xw.remove(), Ps(ww, xw.value)
        }), 50)
      }(ww), !1)
    };
    let As = null;
    ns.copy = ns.cut = (ww, dw) => {
      if (!Qw(ww.contentDOM, ww.observer.selectionRange)) return !1;
      let {
        text: xw,
        Fb: sw,
        linewise: Kw
      } = function(ww) {
        let dw = [],
          xw = [],
          sw = !1;
        for (let Kw of ww.selection.Fb) Kw.empty || (dw.push(ww.sliceDoc(Kw.from, Kw.to)), xw.push(Kw));
        if (!dw.length) {
          let Kw = -1;
          for (let {
              from: sw
            }
            of ww.selection.Fb) {
            let ow = ww.doc.lineAt(sw);
            ow.number > Kw && (dw.push(ow.text), xw.push({
              from: ow.from,
              to: Math.min(ww.doc.length, ow.to + 1)
            })), Kw = ow.number
          }
          sw = !0
        }
        return {
          text: Ns(ww, kd, dw.join(ww.lineBreak)),
          Fb: xw,
          linewise: sw
        }
      }(ww.state);
      if (!xw && !Kw) return !1;
      As = Kw ? xw : null, "cut" != dw.type || ww.state.readOnly || ww.dispatch({
        changes: sw,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let ow = Is ? null : dw.clipboardData;
      return ow ? (ow.clearData(), ow.setData("text/plain", xw), !0) : (function(ww, dw) {
        let xw = ww.dom.parentNode;
        if (!xw) return;
        let sw = xw.appendChild(document.createElement("textarea"));
        sw.style.cssText = "position: fixed; left: -10000px; top: 10px", sw.value = dw, sw.focus(), sw.selectionEnd = dw.length, sw.selectionStart = 0, setTimeout((() => {
          sw.remove(), ww.focus()
        }), 50)
      }(ww, xw), !1)
    };
    const hs = sw.d.define();

    function qs(ww, dw) {
      let xw = [];
      for (let sw of ww.facet(rd)) {
        let Kw = sw(ww, dw);
        Kw && xw.push(Kw)
      }
      return xw.length ? ww.update({
        effects: xw,
        annotations: hs.of(!0)
      }) : null
    }

    function us(ww) {
      setTimeout((() => {
        let dw = ww.hasFocus;
        if (dw != ww.inputState.notifiedFocused) {
          let xw = qs(ww.state, dw);
          xw ? ww.dispatch(xw) : ww.update([])
        }
      }), 10)
    }
    Vs.focus = ww => {
      ww.inputState.lastFocusTime = Date.now(), ww.scrollDOM.scrollTop || !ww.inputState.lastScrollTop && !ww.inputState.lastScrollLeft || (ww.scrollDOM.scrollTop = ww.inputState.lastScrollTop, ww.scrollDOM.scrollLeft = ww.inputState.lastScrollLeft), us(ww)
    }, Vs.blur = ww => {
      ww.observer.clearSelectionRange(), us(ww)
    }, Vs.compositionstart = Vs.compositionupdate = ww => {
      ww.observer.editContext || (null == ww.inputState.compositionFirstChange && (ww.inputState.compositionFirstChange = !0), ww.inputState.composing < 0 && (ww.inputState.composing = 0))
    }, Vs.compositionend = ww => {
      ww.observer.editContext || (ww.inputState.composing = -1, ww.inputState.compositionEndedAt = Date.now(), ww.inputState.compositionPendingKey = !0, ww.inputState.compositionPendingChange = ww.observer.pendingRecords().length > 0, ww.inputState.compositionFirstChange = null, yw.chrome && yw.android ? ww.observer.flushSoon() : ww.inputState.compositionPendingChange ? Promise.resolve().then((() => ww.observer.flush())) : setTimeout((() => {
        ww.inputState.composing < 0 && ww.docView.hasComposition && ww.update([])
      }), 50))
    }, Vs.contextmenu = ww => {
      ww.inputState.lastContextMenu = Date.now()
    }, ns.beforeinput = (ww, dw) => {
      var xw, sw;
      if ("insertText" != dw.inputType && "insertCompositionText" != dw.inputType || (ww.inputState.insertingText = dw.data, ww.inputState.insertingTextAt = Date.now()), "insertReplacementText" == dw.inputType && ww.observer.editContext) {
        let sw = null === (xw = dw.dataTransfer) || void 0 === xw ? void 0 : xw.getData("text/plain"),
          Kw = dw.getTargetRanges();
        if (sw && Kw.length) {
          let dw = Kw[0],
            xw = ww.posAtDOM(dw.startContainer, dw.startOffset),
            ow = ww.posAtDOM(dw.endContainer, dw.endOffset);
          return Ws(ww, {
            from: xw,
            to: ow,
            insert: ww.state.toText(sw)
          }, null), !0
        }
      }
      let Kw;
      if (yw.chrome && yw.android && (Kw = Ds.find((ww => ww.inputType == dw.inputType))) && (ww.observer.delayAndroidKey(Kw.key, Kw.keyCode), "Backspace" == Kw.key || "Delete" == Kw.key)) {
        let dw = (null === (sw = window.visualViewport) || void 0 === sw ? void 0 : sw.height) || 0;
        setTimeout((() => {
          var xw;
          ((null === (xw = window.visualViewport) || void 0 === xw ? void 0 : xw.height) || 0) > dw + 10 && ww.hasFocus && (ww.contentDOM.blur(), ww.focus())
        }), 100)
      }
      return yw.ios && "deleteContentForward" == dw.inputType && ww.observer.flushSoon(), yw.safari && "insertText" == dw.inputType && ww.inputState.composing >= 0 && setTimeout((() => Vs.compositionend(ww, dw)), 20), !1
    };
    const rs = new Set;
    const ls = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let ks = !1;

    function Qs() {
      ks = !1
    }
    class Rs {
      constructor(ww) {
        this.lineWrapping = ww, this.doc = sw.H.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(ww, dw) {
        let xw = this.doc.lineAt(dw).number - this.doc.lineAt(ww).number + 1;
        return this.lineWrapping && (xw += Math.max(0, Math.ceil((dw - ww - xw * this.lineLength * .5) / this.lineLength))), this.lineHeight * xw
      }
      heightForLine(ww) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((ww - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(ww) {
        return this.doc = ww, this
      }
      mustRefreshForWrapping(ww) {
        return ls.indexOf(ww) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(ww) {
        let dw = !1;
        for (let xw = 0; xw < ww.length; xw++) {
          let sw = ww[xw];
          sw < 0 ? xw++ : this.heightSamples[Math.floor(10 * sw)] || (dw = !0, this.heightSamples[Math.floor(10 * sw)] = !0)
        }
        return dw
      }
      refresh(ww, dw, xw, sw, Kw, ow) {
        let vw = ls.indexOf(ww) > -1,
          Ow = Math.abs(dw - this.lineHeight) > .3 || this.lineWrapping != vw || Math.abs(xw - this.charWidth) > .1;
        if (this.lineWrapping = vw, this.lineHeight = dw, this.charWidth = xw, this.textHeight = sw, this.lineLength = Kw, Ow) {
          this.heightSamples = {};
          for (let ww = 0; ww < ow.length; ww++) {
            let dw = ow[ww];
            dw < 0 ? ww++ : this.heightSamples[Math.floor(10 * dw)] = !0
          }
        }
        return Ow
      }
    }
    class zs {
      constructor(ww, dw) {
        this.from = ww, this.heights = dw, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class es {
      constructor(ww, dw, xw, sw, Kw) {
        this.from = ww, this.length = dw, this.top = xw, this.height = sw, this._content = Kw
      }
      get type() {
        return "number" == typeof this._content ? iw.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof hw ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(ww) {
        let dw = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(ww._content) ? ww._content : [ww]);
        return new es(this.from, this.length + ww.length, this.top, this.height + ww.height, dw)
      }
    }
    var Gs = function(ww) {
      return ww[ww.ByPos = 0] = "ByPos", ww[ww.ByHeight = 1] = "ByHeight", ww[ww.ByPosNoHeight = 2] = "ByPosNoHeight", ww
    }(Gs || (Gs = {}));
    const Fs = .001;
    class Zs {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = ww, this.height = dw, this.flags = xw
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(ww) {
        this.flags = (ww ? 2 : 0) | -3 & this.flags
      }
      setHeight(ww) {
        this.height != ww && (Math.abs(this.height - ww) > Fs && (ks = !0), this.height = ww)
      }
      replace(ww, dw, xw) {
        return Zs.of(xw)
      }
      decomposeLeft(ww, dw) {
        dw.push(this)
      }
      decomposeRight(ww, dw) {
        dw.push(this)
      }
      applyChanges(ww, dw, xw, sw) {
        let Kw = this,
          ow = xw.doc;
        for (let vw = sw.length - 1; vw >= 0; vw--) {
          let {
            fromA: Ow,
            toA: Ww,
            fromB: Sw,
            toB: Cw
          } = sw[vw], Hw = Kw.lineAt(Ow, Gs.ByPosNoHeight, xw.setDoc(dw), 0, 0), bw = Hw.to >= Ww ? Hw : Kw.lineAt(Ww, Gs.ByPosNoHeight, xw, 0, 0);
          for (Cw += bw.to - Ww, Ww = bw.to; vw > 0 && Hw.from <= sw[vw - 1].toA;) Ow = sw[vw - 1].fromA, Sw = sw[vw - 1].fromB, vw--, Ow < Hw.from && (Hw = Kw.lineAt(Ow, Gs.ByPosNoHeight, xw, 0, 0));
          Sw += Hw.from - Ow, Ow = Hw.from;
          let mw = sK.build(xw.setDoc(ow), ww, Sw, Cw);
          Kw = Xs(Kw, Kw.replace(Ow, Ww, mw))
        }
        return Kw.updateHeight(xw, 0)
      }
      static empty() {
        return new gs(0, 0, 0)
      }
      static of (ww) {
        if (1 == ww.length) return ww[0];
        let dw = 0,
          xw = ww.length,
          sw = 0,
          Kw = 0;
        for (;;)
          if (dw == xw)
            if (sw > 2 * Kw) {
              let Kw = ww[dw - 1];
              Kw.break ? ww.splice(--dw, 1, Kw.left, null, Kw.right) : ww.splice(--dw, 1, Kw.left, Kw.right), xw += 1 + Kw.break, sw -= Kw.size
            } else {
              if (!(Kw > 2 * sw)) break;
              {
                let dw = ww[xw];
                dw.break ? ww.splice(xw, 1, dw.left, null, dw.right) : ww.splice(xw, 1, dw.left, dw.right), xw += 2 + dw.break, Kw -= dw.size
              }
            }
        else if (sw < Kw) {
          let xw = ww[dw++];
          xw && (sw += xw.size)
        } else {
          let dw = ww[--xw];
          dw && (Kw += dw.size)
        }
        let ow = 0;
        return null == ww[dw - 1] ? (ow = 1, dw--) : null == ww[dw] && (ow = 1, xw++), new dK(Zs.of(ww.slice(0, dw)), ow, Zs.of(ww.slice(xw)))
      }
    }

    function Xs(ww, dw) {
      return ww == dw ? ww : (ww.constructor != dw.constructor && (ks = !0), dw)
    }
    Zs.prototype.size = 1;
    const Bs = aw.replace({});
    class Ls extends Zs {
      constructor(ww, dw, xw) {
        super(ww, dw), this.deco = xw, this.spaceAbove = 0
      }
      mainBlock(ww, dw) {
        return new es(dw, this.length, ww + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(ww, dw, xw, sw) {
        return this.spaceAbove && ww < xw + this.spaceAbove ? new es(sw, 0, xw, this.spaceAbove, Bs) : this.mainBlock(xw, sw)
      }
      lineAt(ww, dw, xw, sw, Kw) {
        let ow = this.mainBlock(sw, Kw);
        return this.spaceAbove ? this.blockAt(0, xw, sw, Kw).join(ow) : ow
      }
      forEachLine(ww, dw, xw, sw, Kw, ow) {
        ww <= Kw + this.length && dw >= Kw && ow(this.lineAt(0, Gs.ByPos, xw, sw, Kw))
      }
      setMeasuredHeight(ww) {
        let dw = ww.heights[ww.index++];
        dw < 0 ? (this.spaceAbove = -dw, dw = ww.heights[ww.index++]) : this.spaceAbove = 0, this.setHeight(dw)
      }
      updateHeight(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xw = arguments.length > 3 ? arguments[3] : void 0;
        return xw && xw.from <= dw && xw.more && this.setMeasuredHeight(xw), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class gs extends Ls {
      constructor(ww, dw, xw) {
        super(ww, dw, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = xw
      }
      mainBlock(ww, dw) {
        return new es(dw, this.length, ww + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(ww, dw, xw) {
        let sw = xw[0];
        return 1 == xw.length && (sw instanceof gs || sw instanceof wK && 4 & sw.flags) && Math.abs(this.length - sw.length) < 10 ? (sw instanceof wK ? sw = new gs(sw.length, this.height, this.spaceAbove) : sw.height = this.height, this.outdated || (sw.outdated = !1), sw) : Zs.of(xw)
      }
      updateHeight(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          sw = arguments.length > 3 ? arguments[3] : void 0;
        return sw && sw.from <= dw && sw.more ? this.setMeasuredHeight(sw) : (xw || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, ww.heightForLine(this.length - this.collapsed)) + this.breaks * ww.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class wK extends Zs {
      constructor(ww) {
        super(ww, 0)
      }
      heightMetrics(ww, dw) {
        let xw, sw = ww.doc.lineAt(dw).number,
          Kw = ww.doc.lineAt(dw + this.length).number,
          ow = Kw - sw + 1,
          vw = 0;
        if (ww.lineWrapping) {
          let dw = Math.min(this.height, ww.lineHeight * ow);
          xw = dw / ow, this.length > ow + 1 && (vw = (this.height - dw) / (this.length - ow - 1))
        } else xw = this.height / ow;
        return {
          firstLine: sw,
          lastLine: Kw,
          perLine: xw,
          perChar: vw
        }
      }
      blockAt(ww, dw, xw, sw) {
        let {
          firstLine: Kw,
          lastLine: ow,
          perLine: vw,
          perChar: Ow
        } = this.heightMetrics(dw, sw);
        if (dw.lineWrapping) {
          let Kw = sw + (ww < dw.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (ww - xw) / this.height)) * this.length)),
            ow = dw.doc.lineAt(Kw),
            Ww = vw + ow.length * Ow,
            Sw = Math.max(xw, ww - Ww / 2);
          return new es(ow.from, ow.length, Sw, Ww, 0)
        } {
          let sw = Math.max(0, Math.min(ow - Kw, Math.floor((ww - xw) / vw))),
            {
              from: Ow,
              length: Ww
            } = dw.doc.line(Kw + sw);
          return new es(Ow, Ww, xw + vw * sw, vw, 0)
        }
      }
      lineAt(ww, dw, xw, sw, Kw) {
        if (dw == Gs.ByHeight) return this.blockAt(ww, xw, sw, Kw);
        if (dw == Gs.ByPosNoHeight) {
          let {
            from: dw,
            to: sw
          } = xw.doc.lineAt(ww);
          return new es(dw, sw - dw, 0, 0, 0)
        }
        let {
          firstLine: ow,
          perLine: vw,
          perChar: Ow
        } = this.heightMetrics(xw, Kw), Ww = xw.doc.lineAt(ww), Sw = vw + Ww.length * Ow, Cw = Ww.number - ow, Hw = sw + vw * Cw + Ow * (Ww.from - Kw - Cw);
        return new es(Ww.from, Ww.length, Math.max(sw, Math.min(Hw, sw + this.height - Sw)), Sw, 0)
      }
      forEachLine(ww, dw, xw, sw, Kw, ow) {
        ww = Math.max(ww, Kw), dw = Math.min(dw, Kw + this.length);
        let {
          firstLine: vw,
          perLine: Ow,
          perChar: Ww
        } = this.heightMetrics(xw, Kw);
        for (let Sw = ww, Cw = sw; Sw <= dw;) {
          let dw = xw.doc.lineAt(Sw);
          if (Sw == ww) {
            let xw = dw.number - vw;
            Cw += Ow * xw + Ww * (ww - Kw - xw)
          }
          let sw = Ow + Ww * dw.length;
          ow(new es(dw.from, dw.length, Cw, sw, 0)), Cw += sw, Sw = dw.to + 1
        }
      }
      replace(ww, dw, xw) {
        let sw = this.length - dw;
        if (sw > 0) {
          let ww = xw[xw.length - 1];
          ww instanceof wK ? xw[xw.length - 1] = new wK(ww.length + sw) : xw.push(null, new wK(sw - 1))
        }
        if (ww > 0) {
          let dw = xw[0];
          dw instanceof wK ? xw[0] = new wK(ww + dw.length) : xw.unshift(new wK(ww - 1), null)
        }
        return Zs.of(xw)
      }
      decomposeLeft(ww, dw) {
        dw.push(new wK(ww - 1), null)
      }
      decomposeRight(ww, dw) {
        dw.push(null, new wK(this.length - ww - 1))
      }
      updateHeight(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          sw = arguments.length > 3 ? arguments[3] : void 0,
          Kw = dw + this.length;
        if (sw && sw.from <= dw + this.length && sw.more) {
          let xw = [],
            ow = Math.max(dw, sw.from),
            vw = -1;
          for (sw.from > dw && xw.push(new wK(sw.from - dw - 1).updateHeight(ww, dw)); ow <= Kw && sw.more;) {
            let dw = ww.doc.lineAt(ow).length;
            xw.length && xw.push(null);
            let Kw = sw.heights[sw.index++],
              Ow = 0;
            Kw < 0 && (Ow = -Kw, Kw = sw.heights[sw.index++]), -1 == vw ? vw = Kw : Math.abs(Kw - vw) >= Fs && (vw = -2);
            let Ww = new gs(dw, Kw, Ow);
            Ww.outdated = !1, xw.push(Ww), ow += dw + 1
          }
          ow <= Kw && xw.push(null, new wK(Kw - ow).updateHeight(ww, ow));
          let Ow = Zs.of(xw);
          return (vw < 0 || Math.abs(Ow.height - this.height) >= Fs || Math.abs(vw - this.heightMetrics(ww, dw).perLine) >= Fs) && (ks = !0), Xs(this, Ow)
        }
        return (xw || this.outdated) && (this.setHeight(ww.heightForGap(dw, dw + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class dK extends Zs {
      constructor(ww, dw, xw) {
        super(ww.length + dw + xw.length, ww.height + xw.height, dw | (ww.outdated || xw.outdated ? 2 : 0)), this.left = ww, this.right = xw, this.size = ww.size + xw.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(ww, dw, xw, sw) {
        let Kw = xw + this.left.height;
        return ww < Kw ? this.left.blockAt(ww, dw, xw, sw) : this.right.blockAt(ww, dw, Kw, sw + this.left.length + this.break)
      }
      lineAt(ww, dw, xw, sw, Kw) {
        let ow = sw + this.left.height,
          vw = Kw + this.left.length + this.break,
          Ow = dw == Gs.ByHeight ? ww < ow : ww < vw,
          Ww = Ow ? this.left.lineAt(ww, dw, xw, sw, Kw) : this.right.lineAt(ww, dw, xw, ow, vw);
        if (this.break || (Ow ? Ww.to < vw : Ww.from > vw)) return Ww;
        let Sw = dw == Gs.ByPosNoHeight ? Gs.ByPosNoHeight : Gs.ByPos;
        return Ow ? Ww.join(this.right.lineAt(vw, Sw, xw, ow, vw)) : this.left.lineAt(vw, Sw, xw, sw, Kw).join(Ww)
      }
      forEachLine(ww, dw, xw, sw, Kw, ow) {
        let vw = sw + this.left.height,
          Ow = Kw + this.left.length + this.break;
        if (this.break) ww < Ow && this.left.forEachLine(ww, dw, xw, sw, Kw, ow), dw >= Ow && this.right.forEachLine(ww, dw, xw, vw, Ow, ow);
        else {
          let Ww = this.lineAt(Ow, Gs.ByPos, xw, sw, Kw);
          ww < Ww.from && this.left.forEachLine(ww, Ww.from - 1, xw, sw, Kw, ow), Ww.to >= ww && Ww.from <= dw && ow(Ww), dw > Ww.to && this.right.forEachLine(Ww.to + 1, dw, xw, vw, Ow, ow)
        }
      }
      replace(ww, dw, xw) {
        let sw = this.left.length + this.break;
        if (dw < sw) return this.balanced(this.left.replace(ww, dw, xw), this.right);
        if (ww > this.left.length) return this.balanced(this.left, this.right.replace(ww - sw, dw - sw, xw));
        let Kw = [];
        ww > 0 && this.decomposeLeft(ww, Kw);
        let ow = Kw.length;
        for (let vw of xw) Kw.push(vw);
        if (ww > 0 && xK(Kw, ow - 1), dw < this.length) {
          let ww = Kw.length;
          this.decomposeRight(dw, Kw), xK(Kw, ww)
        }
        return Zs.of(Kw)
      }
      decomposeLeft(ww, dw) {
        let xw = this.left.length;
        if (ww <= xw) return this.left.decomposeLeft(ww, dw);
        dw.push(this.left), this.break && (xw++, ww >= xw && dw.push(null)), ww > xw && this.right.decomposeLeft(ww - xw, dw)
      }
      decomposeRight(ww, dw) {
        let xw = this.left.length,
          sw = xw + this.break;
        if (ww >= sw) return this.right.decomposeRight(ww - sw, dw);
        ww < xw && this.left.decomposeRight(ww, dw), this.break && ww < sw && dw.push(null), dw.push(this.right)
      }
      balanced(ww, dw) {
        return ww.size > 2 * dw.size || dw.size > 2 * ww.size ? Zs.of(this.break ? [ww, null, dw] : [ww, dw]) : (this.left = Xs(this.left, ww), this.right = Xs(this.right, dw), this.setHeight(ww.height + dw.height), this.outdated = ww.outdated || dw.outdated, this.size = ww.size + dw.size, this.length = ww.length + this.break+dw.length, this)
      }
      updateHeight(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          sw = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: Kw,
            right: ow
          } = this,
          vw = dw + Kw.length + this.break,
          Ow = null;
        return sw && sw.from <= dw + Kw.length && sw.more ? Ow = Kw = Kw.updateHeight(ww, dw, xw, sw) : Kw.updateHeight(ww, dw, xw), sw && sw.from <= vw + ow.length && sw.more ? Ow = ow = ow.updateHeight(ww, vw, xw, sw) : ow.updateHeight(ww, vw, xw), Ow ? this.balanced(Kw, ow) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function xK(ww, dw) {
      let xw, sw;
      null == ww[dw] && (xw = ww[dw - 1]) instanceof wK && (sw = ww[dw + 1]) instanceof wK && ww.splice(dw - 1, 3, new wK(xw.length + 1 + sw.length))
    }
    class sK {
      constructor(ww, dw) {
        this.pos = ww, this.oracle = dw, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = ww
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(ww, dw) {
        if (this.lineStart > -1) {
          let ww = Math.min(dw, this.lineEnd),
            xw = this.nodes[this.nodes.length - 1];
          xw instanceof gs ? xw.length += ww - this.pos : (ww > this.pos || !this.isCovered) && this.nodes.push(new gs(ww - this.pos, -1, 0)), this.writtenTo = ww, dw > ww && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = dw
      }
      point(ww, dw, xw) {
        if (ww < dw || xw.heightRelevant) {
          let sw = xw.widget ? xw.widget.estimatedHeight : 0,
            Kw = xw.widget ? xw.widget.lineBreaks : 0;
          sw < 0 && (sw = this.oracle.lineHeight);
          let ow = dw - ww;
          xw.block ? this.addBlock(new Ls(ow, sw, xw)) : (ow || Kw || sw >= 5) && this.addLineDeco(sw, Kw, ow)
        } else dw > ww && this.span(ww, dw);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: ww,
          to: dw
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = ww, this.lineEnd = dw, this.writtenTo < ww && ((this.writtenTo < ww - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, ww - 1)), this.nodes.push(null)), this.pos > ww && this.nodes.push(new gs(this.pos - ww, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(ww, dw) {
        let xw = new wK(dw - ww);
        return this.oracle.doc.lineAt(ww).to == dw && (xw.flags |= 4), xw
      }
      ensureLine() {
        this.enterLine();
        let ww = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (ww instanceof gs) return ww;
        let dw = new gs(0, -1, 0);
        return this.nodes.push(dw), dw
      }
      addBlock(ww) {
        this.enterLine();
        let dw = ww.deco;
        dw && dw.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(ww), this.writtenTo = this.pos = this.pos + ww.length, dw && dw.endSide > 0 && (this.covering = ww)
      }
      addLineDeco(ww, dw, xw) {
        let sw = this.ensureLine();
        sw.length += xw, sw.collapsed += xw, sw.widgetHeight = Math.max(sw.widgetHeight, ww), sw.breaks += dw, this.writtenTo = this.pos = this.pos + xw
      }
      finish(ww) {
        let dw = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || dw instanceof gs || this.isCovered ? (this.writtenTo < this.pos || null == dw) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new gs(0, -1, 0));
        let xw = ww;
        for (let sw of this.nodes) sw instanceof gs && sw.updateHeight(this.oracle, xw), xw += sw ? sw.length : 1;
        return this.nodes
      }
      static build(ww, dw, xw, Kw) {
        let ow = new sK(xw, ww);
        return sw.x.spans(dw, xw, Kw, ow, 0), ow.finish(xw)
      }
    }
    class KK {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(ww, dw, xw, sw) {
        (ww < dw || xw && xw.heightRelevant || sw && sw.heightRelevant) && uw(ww, dw, this.changes, 5)
      }
    }

    function oK(ww, dw) {
      let xw = ww.getBoundingClientRect(),
        sw = ww.ownerDocument,
        Kw = sw.defaultView || window,
        ow = Math.max(0, xw.left),
        vw = Math.min(Kw.innerWidth, xw.right),
        Ow = Math.max(0, xw.top),
        Ww = Math.min(Kw.innerHeight, xw.bottom);
      for (let Sw = ww.parentNode; Sw && Sw != sw.body;)
        if (1 == Sw.nodeType) {
          let dw = Sw,
            xw = window.getComputedStyle(dw);
          if ((dw.scrollHeight > dw.clientHeight || dw.scrollWidth > dw.clientWidth) && "visible" != xw.overflow) {
            let xw = dw.getBoundingClientRect();
            ow = Math.max(ow, xw.left), vw = Math.min(vw, xw.right), Ow = Math.max(Ow, xw.top), Ww = Math.min(Sw == ww.parentNode ? Kw.innerHeight : Ww, xw.bottom)
          }
          Sw = "absolute" == xw.position || "fixed" == xw.position ? dw.offsetParent : dw.parentNode
        } else {
          if (11 != Sw.nodeType) break;
          Sw = Sw.host
        } return {
        left: ow - xw.left,
        right: Math.max(ow, vw) - xw.left,
        top: Ow - (xw.top + dw),
        bottom: Math.max(Ow, Ww) - (xw.top + dw)
      }
    }

    function vK(ww, dw) {
      let xw = ww.getBoundingClientRect();
      return {
        left: 0,
        right: xw.right - xw.left,
        top: dw,
        bottom: xw.bottom - (xw.top + dw)
      }
    }
    class OK {
      constructor(ww, dw, xw, sw) {
        this.from = ww, this.to = dw, this.size = xw, this.displaySize = sw
      }
      static same(ww, dw) {
        if (ww.length != dw.length) return !1;
        for (let xw = 0; xw < ww.length; xw++) {
          let sw = ww[xw],
            Kw = dw[xw];
          if (sw.from != Kw.from || sw.to != Kw.to || sw.size != Kw.size) return !1
        }
        return !0
      }
      draw(ww, dw) {
        return aw.replace({
          widget: new WK(this.displaySize * (dw ? ww.scaleY : ww.scaleX), dw)
        }).range(this.from, this.to)
      }
    }
    class WK extends Uw {
      constructor(ww, dw) {
        super(), this.size = ww, this.vertical = dw
      }
      eq(ww) {
        return ww.size == this.size && ww.vertical == this.vertical
      }
      toDOM() {
        let ww = document.createElement("div");
        return this.vertical ? ww.style.height = this.size + "px" : (ww.style.width = this.size + "px", ww.style.height = "2px", ww.style.display = "inline-block"), ww
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class SK {
      constructor(ww, dw) {
        this.view = ww, this.state = dw, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = mK, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = Cd.LTR, this.Sxw = [], this.mustEnforceCursorAssoc = !1;
        let xw = dw.facet(xx).some((ww => "function" != typeof ww && "cm-lineWrapping" == ww.class));
        this.heightOracle = new Rs(xw), this.stateDeco = DK(dw), this.heightMap = Zs.empty().applyChanges(this.stateDeco, sw.H.empty, this.heightOracle.setDoc(dw.doc), [new bx(0, 0, 0, dw.doc.length)]);
        for (let sw = 0; sw < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); sw++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = aw.set(this.lineGaps.map((ww => ww.draw(this, !1)))), this.scrollParent = ww.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let ww = [this.viewport],
          {
            main: dw
          } = this.state.selection;
        for (let xw = 0; xw <= 1; xw++) {
          let sw = xw ? dw.head : dw.anchor;
          if (!ww.some((ww => {
              let {
                from: dw,
                to: xw
              } = ww;
              return sw >= dw && sw <= xw
            }))) {
            let {
              from: dw,
              to: xw
            } = this.lineBlockAt(sw);
            ww.push(new CK(dw, xw))
          }
        }
        return this.viewports = ww.sort(((ww, dw) => ww.from - dw.from)), this.updateScaler()
      }
      updateScaler() {
        let ww = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? mK : new YK(this.heightOracle, this.heightMap, this.viewports), ww.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (ww => {
          this.viewportLines.push(tK(ww, this.scaler))
        }))
      }
      update(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = ww.state;
        let xw = this.stateDeco;
        this.stateDeco = DK(this.state);
        let Kw = ww.changedRanges,
          ow = bx.extendWithRanges(Kw, function(ww, dw, xw) {
            let Kw = new KK;
            return sw.x.compare(ww, dw, xw, Kw, 0), Kw.changes
          }(xw, this.stateDeco, ww ? ww.changes : sw.ChangeSet.empty(this.state.doc.length))),
          vw = this.heightMap.height,
          Ow = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Qs(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, ww.startState.doc, this.heightOracle.setDoc(this.state.doc), ow), (this.heightMap.height != vw || ks) && (ww.flags |= 2), Ow ? (this.scrollAnchorPos = ww.changes.mapPos(Ow.from, -1), this.scrollAnchorHeight = Ow.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = vw);
        let Ww = ow.length ? this.mapViewport(this.viewport, ww.changes) : this.viewport;
        (dw && (dw.range.head < Ww.from || dw.range.head > Ww.to) || !this.viewportIsAppropriate(Ww)) && (Ww = this.getViewport(0, dw));
        let Sw = Ww.from != this.viewport.from || Ww.to != this.viewport.to;
        this.viewport = Ww, ww.flags |= this.updateForViewport(), (Sw || !ww.changes.empty || 2 & ww.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, ww.changes))), ww.flags |= this.computeVisibleRanges(ww.changes), dw && (this.scrollTarget = dw), !this.mustEnforceCursorAssoc && (ww.selectionSet || ww.focusChanged) && ww.view.lineWrapping && ww.state.selection.main.empty && ww.state.selection.main.assoc && !ww.state.facet(Rd) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: ww
        } = this, dw = ww.contentDOM, xw = window.getComputedStyle(dw), Kw = this.heightOracle, ow = xw.whiteSpace;
        this.defaultTextDirection = "rtl" == xw.direction ? Cd.RTL : Cd.LTR;
        let vw = this.heightOracle.mustRefreshForWrapping(ow) || "refresh" === this.mustMeasureContent,
          Ow = dw.getBoundingClientRect(),
          Ww = vw || this.mustMeasureContent || this.contentDOMHeight != Ow.height;
        this.contentDOMHeight = Ow.height, this.mustMeasureContent = !1;
        let Sw = 0,
          Cw = 0;
        if (Ow.width && Ow.height) {
          let {
            scaleX: ww,
            scaleY: xw
          } = Lw(dw, Ow);
          (ww > .005 && Math.abs(this.scaleX - ww) > .005 || xw > .005 && Math.abs(this.scaleY - xw) > .005) && (this.scaleX = ww, this.scaleY = xw, Sw |= 16, vw = Ww = !0)
        }
        let Hw = (parseInt(xw.paddingTop) || 0) * this.scaleY,
          bw = (parseInt(xw.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == Hw && this.paddingBottom == bw || (this.paddingTop = Hw, this.paddingBottom = bw, Sw |= 18), this.editorWidth != ww.scrollDOM.clientWidth && (Kw.lineWrapping && (Ww = !0), this.editorWidth = ww.scrollDOM.clientWidth, Sw |= 16);
        let mw = gw(this.view.contentDOM, !1).y;
        mw != this.scrollParent && (this.scrollParent = mw, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let Dw = this.getScrollOffset();
        this.scrollOffset != Dw && (this.scrollAnchorHeight = -1, this.scrollOffset = Dw), this.scrolledToBottom = vd(this.scrollParent || ww.win);
        let Yw = (this.printing ? vK : oK)(dw, this.paddingTop),
          tw = Yw.top - this.pixelViewport.top,
          Mw = Yw.bottom - this.pixelViewport.bottom;
        this.pixelViewport = Yw;
        let nw = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (nw != this.inView && (this.inView = nw, nw && (Ww = !0)), !this.inView && !this.scrollTarget && ! function(ww) {
            let dw = ww.getBoundingClientRect(),
              xw = ww.ownerDocument.defaultView || window;
            return dw.left < xw.innerWidth && dw.right > 0 && dw.top < xw.innerHeight && dw.bottom > 0
          }(ww.dom)) return 0;
        let Vw = Ow.width;
        if (this.contentDOMWidth == Vw && this.editorHeight == ww.scrollDOM.clientHeight || (this.contentDOMWidth = Ow.width, this.editorHeight = ww.scrollDOM.clientHeight, Sw |= 16), Ww) {
          let dw = ww.docView.measureVisibleLineHeights(this.viewport);
          if (Kw.mustRefreshForHeights(dw) && (vw = !0), vw || Kw.lineWrapping && Math.abs(Vw - this.contentDOMWidth) > Kw.charWidth) {
            let {
              lineHeight: xw,
              charWidth: sw,
              textHeight: Ow
            } = ww.docView.measureTextSize();
            vw = xw > 0 && Kw.refresh(ow, xw, sw, Ow, Math.max(5, Vw / sw), dw), vw && (ww.docView.minWidth = 0, Sw |= 16)
          }
          tw > 0 && Mw > 0 ? Cw = Math.max(tw, Mw) : tw < 0 && Mw < 0 && (Cw = Math.min(tw, Mw)), Qs();
          for (let xw of this.viewports) {
            let ow = xw.from == this.viewport.from ? dw : ww.docView.measureVisibleLineHeights(xw);
            this.heightMap = (vw ? Zs.empty().applyChanges(this.stateDeco, sw.H.empty, this.heightOracle, [new bx(0, 0, 0, ww.state.doc.length)]) : this.heightMap).updateHeight(Kw, 0, vw, new zs(xw.from, ow))
          }
          ks && (Sw |= 2)
        }
        let Iw = !this.viewportIsAppropriate(this.viewport, Cw) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return Iw && (2 & Sw && (Sw |= this.updateScaler()), this.viewport = this.getViewport(Cw, this.scrollTarget), Sw |= this.updateForViewport()), (2 & Sw || Iw) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(vw ? [] : this.lineGaps, ww)), Sw |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, ww.docView.enforceCursorAssoc()), Sw
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(ww, dw) {
        let xw = .5 - Math.max(-.5, Math.min(.5, ww / 1e3 / 2)),
          sw = this.heightMap,
          Kw = this.heightOracle,
          {
            visibleTop: ow,
            visibleBottom: vw
          } = this,
          Ow = new CK(sw.lineAt(ow - 1e3 * xw, Gs.ByHeight, Kw, 0, 0).from, sw.lineAt(vw + 1e3 * (1 - xw), Gs.ByHeight, Kw, 0, 0).to);
        if (dw) {
          let {
            head: ww
          } = dw.range;
          if (ww < Ow.from || ww > Ow.to) {
            let xw, ow = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              vw = sw.lineAt(ww, Gs.ByPos, Kw, 0, 0);
            xw = "center" == dw.y ? (vw.top + vw.bottom) / 2 - ow / 2 : "start" == dw.y || "nearest" == dw.y && ww < Ow.from ? vw.top : vw.bottom - ow, Ow = new CK(sw.lineAt(xw - 500, Gs.ByHeight, Kw, 0, 0).from, sw.lineAt(xw + ow + 500, Gs.ByHeight, Kw, 0, 0).to)
          }
        }
        return Ow
      }
      mapViewport(ww, dw) {
        let xw = dw.mapPos(ww.from, -1),
          sw = dw.mapPos(ww.to, 1);
        return new CK(this.heightMap.lineAt(xw, Gs.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(sw, Gs.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(ww) {
        let {
          from: dw,
          to: xw
        } = ww, sw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: Kw
        } = this.heightMap.lineAt(dw, Gs.ByPos, this.heightOracle, 0, 0), {
          bottom: ow
        } = this.heightMap.lineAt(xw, Gs.ByPos, this.heightOracle, 0, 0), {
          visibleTop: vw,
          visibleBottom: Ow
        } = this;
        return (0 == dw || Kw <= vw - Math.max(10, Math.min(-sw, 250))) && (xw == this.state.doc.length || ow >= Ow + Math.max(10, Math.min(sw, 250))) && Kw > vw - 2e3 && ow < Ow + 2e3
      }
      mapLineGaps(ww, dw) {
        if (!ww.length || dw.empty) return ww;
        let xw = [];
        for (let sw of ww) dw.touchesRange(sw.from, sw.to) || xw.push(new OK(dw.mapPos(sw.from), dw.mapPos(sw.to), sw.size, sw.displaySize));
        return xw
      }
      ensureLineGaps(ww, dw) {
        let xw = this.heightOracle.lineWrapping,
          Kw = xw ? 1e4 : 2e3,
          ow = Kw >> 1,
          vw = Kw << 1;
        if (this.defaultTextDirection != Cd.LTR && !xw) return [];
        let Ow = [],
          Ww = (Kw, vw, Sw, Cw) => {
            if (vw - Kw < ow) return;
            let Hw = this.state.selection.main,
              bw = [Hw.from];
            Hw.empty || bw.push(Hw.to);
            for (let ww of bw)
              if (ww > Kw && ww < vw) return Ww(Kw, ww - 10, Sw, Cw), void Ww(ww + 10, vw, Sw, Cw);
            let mw = function(ww, dw) {
              for (let xw of ww)
                if (dw(xw)) return xw;
              return
            }(ww, (ww => ww.from >= Sw.from && ww.to <= Sw.to && Math.abs(ww.from - Kw) < ow && Math.abs(ww.to - vw) < ow && !bw.some((dw => ww.from < dw && ww.to > dw))));
            if (!mw) {
              if (vw < Sw.to && dw && xw && dw.Sxw.some((ww => ww.from <= vw && ww.to >= vw))) {
                let ww = dw.moveToLineBoundary(sw.k.cursor(vw), !1, !0).head;
                ww > Kw && (vw = ww)
              }
              let ww = this.gapSize(Sw, Kw, vw, Cw);
              mw = new OK(Kw, vw, ww, xw || ww < 2e6 ? ww : 2e6)
            }
            Ow.push(mw)
          },
          Sw = dw => {
            if (dw.length < vw || dw.type != iw.Text) return;
            let ow = function(ww, dw, xw) {
              let Kw = [],
                ow = ww,
                vw = 0;
              sw.x.spans(xw, ww, dw, {
                span() {},
                point(ww, dw) {
                  ww > ow && (Kw.push({
                    from: ow,
                    to: ww
                  }), vw += ww - ow), ow = dw
                }
              }, 20), ow < dw && (Kw.push({
                from: ow,
                to: dw
              }), vw += dw - ow);
              return {
                total: vw,
                Fb: Kw
              }
            }(dw.from, dw.to, this.stateDeco);
            if (ow.total < vw) return;
            let Ow, Sw, Cw = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (xw) {
              let ww, xw, sw = Kw / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != Cw) {
                let Kw = bK(ow, Cw),
                  vw = ((this.visibleBottom - this.visibleTop) / 2 + sw) / dw.height;
                ww = Kw - vw, xw = Kw + vw
              } else ww = (this.visibleTop - dw.top - sw) / dw.height, xw = (this.visibleBottom - dw.top + sw) / dw.height;
              Ow = HK(ow, ww), Sw = HK(ow, xw)
            } else {
              let xw = ow.total * this.heightOracle.charWidth,
                sw = Kw * this.heightOracle.charWidth,
                vw = 0;
              if (xw > 2e6)
                for (let Kw of ww) Kw.from >= dw.from && Kw.from < dw.to && Kw.size != Kw.displaySize && Kw.from * this.heightOracle.charWidth + vw < this.pixelViewport.left && (vw = Kw.size - Kw.displaySize);
              let Ww, Hw, bw = this.pixelViewport.left + vw,
                mw = this.pixelViewport.right + vw;
              if (null != Cw) {
                let ww = bK(ow, Cw),
                  dw = ((mw - bw) / 2 + sw) / xw;
                Ww = ww - dw, Hw = ww + dw
              } else Ww = (bw - sw) / xw, Hw = (mw + sw) / xw;
              Ow = HK(ow, Ww), Sw = HK(ow, Hw)
            }
            Ow > dw.from && Ww(dw.from, Ow, dw, ow), Sw < dw.to && Ww(Sw, dw.to, dw, ow)
          };
        for (let sw of this.viewportLines) Array.isArray(sw.type) ? sw.type.forEach(Sw) : Sw(sw);
        return Ow
      }
      gapSize(ww, dw, xw, sw) {
        let Kw = bK(sw, xw) - bK(sw, dw);
        return this.heightOracle.lineWrapping ? ww.height * Kw : sw.total * this.heightOracle.charWidth * Kw
      }
      updateLineGaps(ww) {
        OK.same(ww, this.lineGaps) || (this.lineGaps = ww, this.lineGapDeco = aw.set(ww.map((ww => ww.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(ww) {
        let dw = this.stateDeco;
        this.lineGaps.length && (dw = dw.concat(this.lineGapDeco));
        let xw = [];
        sw.x.spans(dw, this.viewport.from, this.viewport.to, {
          span(ww, dw) {
            xw.push({
              from: ww,
              to: dw
            })
          },
          point() {}
        }, 20);
        let Kw = 0;
        if (xw.length != this.Sxw.length) Kw = 12;
        else
          for (let sw = 0; sw < xw.length && !(8 & Kw); sw++) {
            let dw = this.Sxw[sw],
              ow = xw[sw];
            dw.from == ow.from && dw.to == ow.to || (Kw |= 4, ww && ww.mapPos(dw.from, -1) == ow.from && ww.mapPos(dw.to, 1) == ow.to || (Kw |= 8))
          }
        return this.Sxw = xw, Kw
      }
      lineBlockAt(ww) {
        return ww >= this.viewport.from && ww <= this.viewport.to && this.viewportLines.find((dw => dw.from <= ww && dw.to >= ww)) || tK(this.heightMap.lineAt(ww, Gs.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(ww) {
        return ww >= this.viewportLines[0].top && ww <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((dw => dw.top <= ww && dw.bottom >= ww)) || tK(this.heightMap.lineAt(this.scaler.fromDOM(ww), Gs.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(ww) {
        let dw = this.lineBlockAtHeight(ww + 8);
        return dw.from >= this.viewport.from || this.viewportLines[0].top - ww > 200 ? dw : this.viewportLines[0]
      }
      elementAtHeight(ww) {
        return tK(this.heightMap.blockAt(this.scaler.fromDOM(ww), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class CK {
      constructor(ww, dw) {
        this.from = ww, this.to = dw
      }
    }

    function HK(ww, dw) {
      let {
        total: xw,
        Fb: sw
      } = ww;
      if (dw <= 0) return sw[0].from;
      if (dw >= 1) return sw[sw.length - 1].to;
      let Kw = Math.floor(xw * dw);
      for (let ow = 0;; ow++) {
        let {
          from: ww,
          to: dw
        } = sw[ow], xw = dw - ww;
        if (Kw <= xw) return ww + Kw;
        Kw -= xw
      }
    }

    function bK(ww, dw) {
      let xw = 0;
      for (let {
          from: sw,
          to: Kw
        }
        of ww.Fb) {
        if (dw <= Kw) {
          xw += dw - sw;
          break
        }
        xw += Kw - sw
      }
      return xw / ww.total
    }
    const mK = {
      toDOM: ww => ww,
      fromDOM: ww => ww,
      scale: 1,
      eq(ww) {
        return ww == this
      }
    };

    function DK(ww) {
      let dw = ww.facet(sx).filter((ww => "function" != typeof ww)),
        xw = ww.facet(ox).filter((ww => "function" != typeof ww));
      return xw.length && dw.push(sw.x.join(xw)), dw
    }
    class YK {
      constructor(ww, dw, xw) {
        let sw = 0,
          Kw = 0,
          ow = 0;
        this.viewports = xw.map((xw => {
          let {
            from: Kw,
            to: ow
          } = xw, vw = dw.lineAt(Kw, Gs.ByPos, ww, 0, 0).top, Ow = dw.lineAt(ow, Gs.ByPos, ww, 0, 0).bottom;
          return sw += Ow - vw, {
            from: Kw,
            to: ow,
            top: vw,
            bottom: Ow,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - sw) / (dw.height - sw);
        for (let vw of this.viewports) vw.domTop = ow + (vw.top - Kw) * this.scale, ow = vw.domBottom = vw.domTop + (vw.bottom - vw.top), Kw = vw.bottom
      }
      toDOM(ww) {
        for (let dw = 0, xw = 0, sw = 0;; dw++) {
          let Kw = dw < this.viewports.length ? this.viewports[dw] : null;
          if (!Kw || ww < Kw.top) return sw + (ww - xw) * this.scale;
          if (ww <= Kw.bottom) return Kw.domTop + (ww - Kw.top);
          xw = Kw.bottom, sw = Kw.domBottom
        }
      }
      fromDOM(ww) {
        for (let dw = 0, xw = 0, sw = 0;; dw++) {
          let Kw = dw < this.viewports.length ? this.viewports[dw] : null;
          if (!Kw || ww < Kw.domTop) return xw + (ww - sw) / this.scale;
          if (ww <= Kw.domBottom) return Kw.top + (ww - Kw.domTop);
          xw = Kw.bottom, sw = Kw.domBottom
        }
      }
      eq(ww) {
        return ww instanceof YK && (this.scale == ww.scale && this.viewports.length == ww.viewports.length && this.viewports.every(((dw, xw) => dw.from == ww.viewports[xw].from && dw.to == ww.viewports[xw].to)))
      }
    }

    function tK(ww, dw) {
      if (1 == dw.scale) return ww;
      let xw = dw.toDOM(ww.top),
        sw = dw.toDOM(ww.bottom);
      return new es(ww.from, ww.length, xw, sw - xw, Array.isArray(ww._content) ? ww._content.map((ww => tK(ww, dw))) : ww._content)
    }
    const cK = sw.m.define({
        combine: ww => ww.join(" ")
      }),
      MK = sw.m.define({
        combine: ww => ww.indexOf(!0) > -1
      }),
      nK = Kw.c.newName(),
      VK = Kw.c.newName(),
      IK = Kw.c.newName(),
      NK = {
        "&light": "." + VK,
        "&dark": "." + IK
      };

    function PK(ww, dw, xw) {
      return new Kw.c(dw, {
        finish: dw => /&/.test(dw) ? dw.replace(/&\w*/, (dw => {
          if ("&" == dw) return ww;
          if (!xw || !xw[dw]) throw new RangeError(`Unsupported selector: ${dw}`);
          return xw[dw]
        })) : ww + " " + dw
      })
    }
    const yK = PK("." + nK, {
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
      }, NK),
      EK = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      fK = yw.ie && yw.ie_version <= 11;
    class JK {
      constructor(ww) {
        this.view = ww, this.active = !1, this.editContext = null, this.selectionRange = new wd, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = ww.contentDOM, this.observer = new MutationObserver((dw => {
          for (let ww of dw) this.queue.push(ww);
          (yw.ie && yw.ie_version <= 11 || yw.ios && ww.composing) && dw.some((ww => "childList" == ww.type && ww.removedNodes.length || "characterData" == ww.type && ww.oldValue.length > ww.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !yw.android || !1 === ww.constructor.EDIT_CONTEXT || yw.chrome && yw.chrome_version < 126 || (this.editContext = new UK(ww), ww.state.facet(Xd) && (ww.contentDOM.editContext = this.editContext.editContext)), fK && (this.onCharData = ww => {
          this.queue.push({
            target: ww.target,
            type: "characterData",
            oldValue: ww.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.mV = this.mV.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var ww;
          (null === (ww = this.view.docView) || void 0 === ww ? void 0 : ww.lastUpdate) < Date.now() - 75 && this.mV()
        })), this.resizeScroll.observe(ww.scrollDOM)), this.addWindowListeners(this.win = ww.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((ww => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), ww.length > 0 && ww[ww.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((ww => {
          ww.length > 0 && ww[ww.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(ww) {
        this.view.inputState.runHandlers("scroll", ww), this.intersecting && this.view.measure()
      }
      onScroll(ww) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(ww)
      }
      mV() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(ww) {
        ("change" != ww.type && ww.type || ww.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(ww) {
        if (this.gapIntersection && (ww.length != this.gaps.length || this.gaps.some(((dw, xw) => dw != ww[xw])))) {
          this.gapIntersection.disconnect();
          for (let dw of ww) this.gapIntersection.observe(dw);
          this.gaps = ww
        }
      }
      onSelectionChange(ww) {
        let dw = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: xw
        } = this, sw = this.selectionRange;
        if (xw.state.facet(Xd) ? xw.root.activeElement != this.dom : !Qw(this.dom, sw)) return;
        let Kw = sw.anchorNode && xw.docView.tile.nearest(sw.anchorNode);
        Kw && Kw.isWidget() && Kw.widget.ignoreEvent(ww) ? dw || (this.selectionChanged = !1) : (yw.ie && yw.ie_version <= 11 || yw.android && yw.chrome) && !xw.state.selection.main.empty && sw.focusNode && zw(sw.focusNode, sw.focusOffset, sw.anchorNode, sw.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: ww
        } = this, dw = lw(ww.root);
        if (!dw) return !1;
        let xw = yw.safari && 11 == ww.root.nodeType && ww.root.activeElement == this.dom && function(ww, dw) {
          if (dw.getComposedRanges) {
            let xw = dw.getComposedRanges(ww.root)[0];
            if (xw) return TK(ww, xw)
          }
          let xw = null;

          function sw(ww) {
            ww.preventDefault(), ww.stopImmediatePropagation(), xw = ww.getTargetRanges()[0]
          }
          return ww.contentDOM.addEventListener("beforeinput", sw, !0), ww.dom.ownerDocument.execCommand("indent"), ww.contentDOM.removeEventListener("beforeinput", sw, !0), xw ? TK(ww, xw) : null
        }(this.view, dw) || dw;
        if (!xw || this.selectionRange.eq(xw)) return !1;
        let sw = Qw(this.dom, xw);
        return sw && !this.selectionChanged && ww.inputState.lastFocusTime > Date.now() - 200 && ww.inputState.lastTouchTime < Date.now() - 300 && function(ww, dw) {
          let xw = dw.focusNode,
            sw = dw.focusOffset;
          if (!xw || dw.anchorNode != xw || dw.anchorOffset != sw) return !1;
          for (sw = Math.min(sw, Zw(xw));;)
            if (sw) {
              if (1 != xw.nodeType) return !1;
              let ww = xw.childNodes[sw - 1];
              "false" == ww.contentEditable ? sw-- : (xw = ww, sw = Zw(xw))
            } else {
              if (xw == ww) return !0;
              sw = ew(xw), xw = xw.parentNode
            }
        }(this.dom, xw) ? (this.view.inputState.lastFocusTime = 0, ww.docView.updateSelection(), !1) : (this.selectionRange.setRange(xw), sw && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(ww, dw) {
        this.selectionRange.set(ww.node, ww.offset, dw.node, dw.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let ww = 0,
          dw = null;
        for (let xw = this.dom; xw;)
          if (1 == xw.nodeType) !dw && ww < this.scrollTargets.length && this.scrollTargets[ww] == xw ? ww++ : dw || (dw = this.scrollTargets.slice(0, ww)), dw && dw.push(xw), xw = xw.assignedSlot || xw.parentNode;
          else {
            if (11 != xw.nodeType) break;
            xw = xw.host
          } if (ww < this.scrollTargets.length && !dw && (dw = this.scrollTargets.slice(0, ww)), dw) {
          for (let ww of this.scrollTargets) ww.removeEventListener("scroll", this.onScroll);
          for (let ww of this.scrollTargets = dw) ww.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(ww) {
        if (!this.active) return ww();
        try {
          return this.stop(), ww()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, EK), fK && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), fK && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(ww, dw) {
        var xw;
        if (!this.delayedAndroidKey) {
          let ww = () => {
            let ww = this.delayedAndroidKey;
            if (ww) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = ww.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && ww.force && od(this.dom, ww.key, ww.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(ww)
        }
        this.delayedAndroidKey && "Enter" != ww || (this.delayedAndroidKey = {
          key: ww,
          keyCode: dw,
          force: this.lastChange < Date.now() - 50 || !!(null === (xw = this.delayedAndroidKey) || void 0 === xw ? void 0 : xw.force)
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
        for (let ww of this.observer.takeRecords()) this.queue.push(ww);
        return this.queue
      }
      processRecords() {
        let ww = this.pendingRecords();
        ww.length && (this.queue = []);
        let dw = -1,
          xw = -1,
          sw = !1;
        for (let Kw of ww) {
          let ww = this.readMutation(Kw);
          ww && (ww.typeOver && (sw = !0), -1 == dw ? ({
            from: dw,
            to: xw
          } = ww) : (dw = Math.min(ww.from, dw), xw = Math.max(ww.to, xw)))
        }
        return {
          from: dw,
          to: xw,
          typeOver: sw
        }
      }
      readChange() {
        let {
          from: ww,
          to: dw,
          typeOver: xw
        } = this.processRecords(), sw = this.selectionChanged && Qw(this.dom, this.selectionRange);
        if (ww < 0 && !sw) return null;
        ww > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let Kw = new os(this.view, ww, dw, xw);
        return this.view.docView.domChanged = {
          newSel: Kw.newSel ? Kw.newSel.main : null
        }, Kw
      }
      flush() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        ww && this.readSelectionRange();
        let dw = this.readChange();
        if (!dw) return this.view.requestMeasure(), !1;
        let xw = this.view.state,
          sw = Os(this.view, dw);
        return this.view.state == xw && (dw.domChanged || dw.newSel && !Cs(this.view.state.selection, dw.newSel.main)) && this.view.update([]), sw
      }
      readMutation(ww) {
        let dw = this.view.docView.tile.nearest(ww.target);
        if (!dw || dw.isWidget()) return null;
        if (dw.markDirty("attributes" == ww.type), "childList" == ww.type) {
          let xw = pK(dw, ww.previousSibling || ww.target.previousSibling, -1),
            sw = pK(dw, ww.nextSibling || ww.target.nextSibling, 1);
          return {
            from: xw ? dw.posAfter(xw) : dw.posAtStart,
            to: sw ? dw.posBefore(sw) : dw.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == ww.type ? {
          from: dw.posAtStart,
          to: dw.posAtEnd,
          typeOver: ww.target.nodeValue == ww.oldValue
        } : null
      }
      setWindow(ww) {
        ww != this.win && (this.removeWindowListeners(this.win), this.win = ww, this.addWindowListeners(this.win))
      }
      addWindowListeners(ww) {
        ww.addEventListener("resize", this.mV), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : ww.addEventListener("beforeprint", this.onPrint), ww.addEventListener("scroll", this.onScroll), ww.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(ww) {
        ww.removeEventListener("scroll", this.onScroll), ww.removeEventListener("resize", this.mV), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : ww.removeEventListener("beforeprint", this.onPrint), ww.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(ww) {
        this.editContext && (this.editContext.update(ww), ww.startState.facet(Xd) != ww.state.facet(Xd) && (ww.view.contentDOM.editContext = ww.state.facet(Xd) ? this.editContext.editContext : null))
      }
      destroy() {
        var ww, dw, xw;
        this.stop(), null === (ww = this.intersection) || void 0 === ww || ww.disconnect(), null === (dw = this.gapIntersection) || void 0 === dw || dw.disconnect(), null === (xw = this.resizeScroll) || void 0 === xw || xw.disconnect();
        for (let sw of this.scrollTargets) sw.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function pK(ww, dw, xw) {
      for (; dw;) {
        let sw = Yx.get(dw);
        if (sw && sw.parent == ww) return sw;
        let Kw = dw.parentNode;
        dw = Kw != ww.dom ? Kw : xw > 0 ? dw.nextSibling : dw.previousSibling
      }
      return null
    }

    function TK(ww, dw) {
      let xw = dw.startContainer,
        sw = dw.startOffset,
        Kw = dw.endContainer,
        ow = dw.endOffset,
        vw = ww.docView.domAtPos(ww.state.selection.main.anchor, 1);
      return zw(vw.node, vw.offset, Kw, ow) && ([xw, sw, Kw, ow] = [Kw, ow, xw, sw]), {
        anchorNode: xw,
        anchorOffset: sw,
        focusNode: Kw,
        focusOffset: ow
      }
    }
    class UK {
      constructor(ww) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(ww.state);
        let dw = this.editContext = new window.EditContext({
          text: ww.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, ww.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(ww.state.selection.main.head)
        });
        this.handlers.textupdate = xw => {
          let Kw = ww.state.selection.main,
            {
              anchor: ow,
              head: vw
            } = Kw,
            Ow = this.toEditorPos(xw.updateRangeStart),
            Ww = this.toEditorPos(xw.updateRangeEnd);
          ww.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: xw.updateRangeStart,
            editorBase: Ow,
            drifted: !1
          });
          let Sw = Ww - Ow > xw.text.length;
          Ow == this.from && ow < this.from ? Ow = ow : Ww == this.to && ow > this.to && (Ww = ow);
          let Cw = Ss(ww.state.sliceDoc(Ow, Ww), xw.text, (Sw ? Kw.from : Kw.to) - Ow, Sw ? "end" : null);
          if (!Cw) {
            let dw = sw.k.single(this.toEditorPos(xw.selectionStart), this.toEditorPos(xw.selectionEnd));
            return void(Cs(dw, Kw) || ww.dispatch({
              selection: dw,
              userEvent: "select"
            }))
          }
          let Hw = {
            from: Cw.from + Ow,
            to: Cw.toA + Ow,
            insert: sw.H.of(xw.text.slice(Cw.from, Cw.toB).split("\n"))
          };
          if ((yw.mac || yw.android) && Hw.from == vw - 1 && /^\. ?$/.test(xw.text) && "off" == ww.contentDOM.getAttribute("autocorrect") && (Hw = {
              from: Ow,
              to: Ww,
              insert: sw.H.of([xw.text.replace(".", " ")])
            }), this.pendingContextChange = Hw, !ww.state.readOnly) {
            let dw = this.to - this.from + (Hw.to - Hw.from + Hw.insert.length);
            Ws(ww, Hw, sw.k.single(this.toEditorPos(xw.selectionStart, dw), this.toEditorPos(xw.selectionEnd, dw)))
          }
          this.pendingContextChange && (this.revertPending(ww.state), this.setSelection(ww.state)), Hw.from < Hw.to && !Hw.insert.length && ww.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(dw.text.slice(Math.max(0, xw.updateRangeStart - 1), Math.min(dw.text.length, xw.updateRangeStart + 1))) && this.handlers.compositionend(xw)
        }, this.handlers.characterboundsupdate = xw => {
          let sw = [],
            Kw = null;
          for (let dw = this.toEditorPos(xw.rangeStart), ow = this.toEditorPos(xw.rangeEnd); dw < ow; dw++) {
            let xw = ww.coordsForChar(dw);
            Kw = xw && new DOMRect(xw.left, xw.top, xw.right - xw.left, xw.bottom - xw.top) || Kw || new DOMRect, sw.push(Kw)
          }
          dw.updateCharacterBounds(xw.rangeStart, sw)
        }, this.handlers.textformatupdate = dw => {
          let xw = [];
          for (let ww of dw.getTextFormats()) {
            let dw = ww.underlineStyle,
              sw = ww.underlineThickness;
            if (!/none/i.test(dw) && !/none/i.test(sw)) {
              let Kw = this.toEditorPos(ww.rangeStart),
                ow = this.toEditorPos(ww.rangeEnd);
              if (Kw < ow) {
                let ww = `text-decoration: underline ${/^[a-z]/.test(dw)?dw+" ":"Dashed"==dw?"dashed ":"Squiggle"==dw?"wavy ":""}${/thin/i.test(sw)?1:2}px`;
                xw.push(aw.mark({
                  attributes: {
                    style: ww
                  }
                }).range(Kw, ow))
              }
            }
          }
          ww.dispatch({
            effects: Fd.of(aw.set(xw))
          })
        }, this.handlers.compositionstart = () => {
          ww.inputState.composing < 0 && (ww.inputState.composing = 0, ww.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (ww.inputState.composing = -1, ww.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: dw
            } = this.composing;
            this.composing = null, dw && this.reset(ww.state)
          }
        };
        for (let xw in this.handlers) dw.addEventListener(xw, this.handlers[xw]);
        this.measureReq = {
          read: ww => {
            this.editContext.updateControlBounds(ww.contentDOM.getBoundingClientRect());
            let dw = lw(ww.root);
            dw && dw.rangeCount && this.editContext.updateSelectionBounds(dw.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(ww) {
        let dw = 0,
          xw = !1,
          sw = this.pendingContextChange;
        return ww.changes.iterChanges(((Kw, ow, vw, Ow, Ww) => {
          if (xw) return;
          let Sw = Ww.length - (ow - Kw);
          if (sw && ow >= sw.to) {
            if (sw.from == Kw && sw.to == ow && sw.insert.eq(Ww)) return sw = this.pendingContextChange = null, dw += Sw, void(this.to += Sw);
            sw = null, this.revertPending(ww.state)
          }
          if (Kw += dw, (ow += dw) <= this.from) this.from += Sw, this.to += Sw;
          else if (Kw < this.to) {
            if (Kw < this.from || ow > this.to || this.to - this.from + Ww.length > 3e4) return void(xw = !0);
            this.editContext.updateText(this.toContextPos(Kw), this.toContextPos(ow), Ww.toString()), this.to += Sw
          }
          dw += Sw
        })), sw && !xw && this.revertPending(ww.state), !xw
      }
      update(ww) {
        let dw = this.pendingContextChange,
          xw = ww.startState.selection.main;
        this.composing && (this.composing.drifted || !ww.changes.touchesRange(xw.from, xw.to) && ww.transactions.some((ww => !ww.isUserEvent("input.type") && ww.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = ww.changes.mapPos(this.composing.editorBase)) : this.applyEdits(ww) && this.rangeIsValid(ww.state) ? (ww.docChanged || ww.selectionSet || dw) && this.setSelection(ww.state) : (this.pendingContextChange = null, this.reset(ww.state)), (ww.geometryChanged || ww.docChanged || ww.selectionSet) && ww.view.requestMeasure(this.measureReq)
      }
      resetRange(ww) {
        let {
          head: dw
        } = ww.selection.main;
        this.from = Math.max(0, dw - 1e4), this.to = Math.min(ww.doc.length, dw + 1e4)
      }
      reset(ww) {
        this.resetRange(ww), this.editContext.updateText(0, this.editContext.text.length, ww.doc.sliceString(this.from, this.to)), this.setSelection(ww)
      }
      revertPending(ww) {
        let dw = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(dw.from), this.toContextPos(dw.from + dw.insert.length), ww.doc.sliceString(dw.from, dw.to))
      }
      setSelection(ww) {
        let {
          main: dw
        } = ww.selection, xw = this.toContextPos(Math.max(this.from, Math.min(this.to, dw.anchor))), sw = this.toContextPos(dw.head);
        this.editContext.selectionStart == xw && this.editContext.selectionEnd == sw || this.editContext.updateSelection(xw, sw)
      }
      rangeIsValid(ww) {
        let {
          head: dw
        } = ww.selection.main;
        return !(this.from > 0 && dw - this.from < 500 || this.to < ww.doc.length && this.to - dw < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        ww = Math.min(ww, dw);
        let xw = this.composing;
        return xw && xw.drifted ? xw.editorBase + (ww - xw.contextBase) : ww + this.from
      }
      toContextPos(ww) {
        let dw = this.composing;
        return dw && dw.drifted ? dw.contextBase + (ww - dw.editorBase) : ww - this.from
      }
      destroy() {
        for (let ww in this.handlers) this.editContext.removeEventListener(ww, this.handlers[ww])
      }
    }
    class iK {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get Sxw() {
        return this.viewState.Sxw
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
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var dw;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), ww.parent && ww.parent.appendChild(this.dom);
        let {
          dispatch: xw
        } = ww;
        this.dispatchTransactions = ww.dispatchTransactions || xw && (ww => ww.forEach((ww => xw(ww, this)))) || (ww => this.update(ww)), this.dispatch = this.dispatch.bind(this), this._root = ww.root || function(ww) {
          for (; ww;) {
            if (ww && (9 == ww.nodeType || 11 == ww.nodeType && ww.host)) return ww;
            ww = ww.assignedSlot || ww.parentNode
          }
          return null
        }(ww.parent) || document, this.viewState = new SK(this, ww.state || sw.l.create(ww)), ww.scrollTo && ww.scrollTo.is(Gd) && (this.viewState.scrollTarget = ww.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(Ld).map((ww => new wx(ww)));
        for (let sw of this.plugins) sw.update(this);
        this.observer = new JK(this), this.inputState = new Hs(this), this.inputState.ensureHandlers(this.plugins), this.docView = new rx(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (dw = document.fonts) || void 0 === dw ? void 0 : dw.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
        let Kw = 1 == dw.length && dw[0] instanceof sw.J ? dw : 1 == dw.length && Array.isArray(dw[0]) ? dw[0] : [this.state.update(...dw)];
        this.dispatchTransactions(Kw, this)
      }
      update(ww) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let dw, xw = !1,
          Kw = !1,
          ow = this.state;
        for (let sw of ww) {
          if (sw.startState != ow) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          ow = sw.state
        }
        if (this.destroyed) return void(this.viewState.state = ow);
        let vw = this.hasFocus,
          Ow = 0,
          Ww = null;
        ww.some((ww => ww.annotation(hs))) ? (this.inputState.notifiedFocused = vw, Ow = 1) : vw != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = vw, Ww = qs(ow, vw), Ww || (Ow = 1));
        let Sw = this.observer.delayedAndroidKey,
          Cw = null;
        if (Sw ? (this.observer.clearDelayedAndroidKey(), Cw = this.observer.readChange(), (Cw && !this.state.doc.eq(ow.doc) || !this.state.selection.eq(ow.selection)) && (Cw = null)) : this.observer.clear(), ow.facet(sw.l.phrases) != this.state.facet(sw.l.phrases)) return this.setState(ow);
        dw = mx.create(this, ow, ww), dw.flags |= Ow;
        let Hw = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let dw of ww) {
            if (Hw && (Hw = Hw.map(dw.changes)), dw.scrollIntoView) {
              let {
                main: ww
              } = dw.state.selection, {
                x: xw,
                y: Kw
              } = this.state.facet(iK.cursorScrollMargin);
              Hw = new ed(ww.empty ? ww : sw.k.cursor(ww.head, ww.head > ww.anchor ? -1 : 1), "nearest", "nearest", Kw, xw)
            }
            for (let ww of dw.effects) ww.is(Gd) && (Hw = ww.value.clip(this.state))
          }
          this.viewState.update(dw, Hw), this.bidiCache = jK.update(this.bidiCache, dw.changes), dw.empty || (this.updatePlugins(dw), this.inputState.update(dw)), xw = this.docView.update(dw), this.state.facet(Hx) != this.styleModules && this.mountStyles(), Kw = this.updateAttrs(), this.showAnnouncements(ww), this.docView.updateSelection(xw, ww.some((ww => ww.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (dw.startState.facet(cK) != dw.state.facet(cK) && (this.viewState.mustMeasureContent = !0), (xw || Kw || Hw || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), xw && this.docViewUpdate(), !dw.empty)
          for (let sw of this.state.facet(qd)) try {
            sw(dw)
          } catch (bw) {
            Zd(this.state, bw, "update listener")
          }(Ww || Cw) && Promise.resolve().then((() => {
            Ww && this.state == Ww.startState && this.dispatch(Ww), Cw && !Os(this, Cw) && Sw.force && od(this.contentDOM, Sw.key, Sw.keyCode)
          }))
      }
      setState(ww) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = ww);
        this.updateState = 2;
        let dw = this.hasFocus;
        try {
          for (let ww of this.plugins) ww.destroy(this);
          this.viewState = new SK(this, ww), this.plugins = ww.facet(Ld).map((ww => new wx(ww))), this.pluginMap.clear();
          for (let ww of this.plugins) ww.update(this);
          this.docView.destroy(), this.docView = new rx(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        dw && this.focus(), this.requestMeasure()
      }
      updatePlugins(ww) {
        let dw = ww.startState.facet(Ld),
          xw = ww.state.facet(Ld);
        if (dw != xw) {
          let sw = [];
          for (let Kw of xw) {
            let xw = dw.indexOf(Kw);
            if (xw < 0) sw.push(new wx(Kw));
            else {
              let dw = this.plugins[xw];
              dw.mustUpdate = ww, sw.push(dw)
            }
          }
          for (let dw of this.plugins) dw.mustUpdate != ww && dw.destroy(this);
          this.plugins = sw, this.pluginMap.clear()
        } else
          for (let sw of this.plugins) sw.mustUpdate = ww;
        for (let sw = 0; sw < this.plugins.length; sw++) this.plugins[sw].update(this);
        dw != xw && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let dw of this.plugins) {
          let xw = dw.value;
          if (xw && xw.docViewUpdate) try {
            xw.docViewUpdate(this)
          } catch (ww) {
            Zd(this.state, ww, "doc view update listener")
          }
        }
      }
      measure() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, ww && this.observer.forceFlush();
        let dw = null,
          xw = this.viewState.scrollParent,
          sw = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: Kw,
            scrollAnchorHeight: ow
          } = this.viewState;
        Math.abs(sw - this.viewState.scrollOffset) > 1 && (ow = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let ww = 0;; ww++) {
            if (ow < 0)
              if (vd(xw || this.win)) Kw = -1, ow = this.viewState.heightMap.height;
              else {
                let ww = this.viewState.scrollAnchorAt(sw);
                Kw = ww.from, ow = ww.top
              } this.updateState = 1;
            let Ow = this.viewState.measure();
            if (!Ow && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (ww > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let Ww = [];
            4 & Ow || ([this.measureRequests, Ww] = [Ww, this.measureRequests]);
            let Sw = Ww.map((ww => {
                try {
                  return ww.read(this)
                } catch (dw) {
                  return Zd(this.state, dw), AK
                }
              })),
              Cw = mx.create(this, this.state, []),
              Hw = !1;
            Cw.flags |= Ow, dw ? dw.flags |= Ow : dw = Cw, this.updateState = 2, Cw.empty || (this.updatePlugins(Cw), this.inputState.update(Cw), this.updateAttrs(), Hw = this.docView.update(Cw), Hw && this.docViewUpdate());
            for (let ww = 0; ww < Ww.length; ww++)
              if (Sw[ww] != AK) try {
                let dw = Ww[ww];
                dw.write && dw.write(Sw[ww], this)
              } catch (vw) {
                Zd(this.state, vw)
              }
            if (Hw && this.docView.updateSelection(!0), !Cw.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, ow = -1;
                  continue
                } {
                  let ww = ((Kw < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(Kw).top) - ow) / this.scaleY;
                  if ((ww > 1 || ww < -1) && (xw == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    sw += ww, xw ? xw.scrollTop += ww : this.win.scrollBy(0, ww), ow = -1;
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
        if (dw && !dw.empty)
          for (let Ow of this.state.facet(qd)) Ow(dw)
      }
      get themeClasses() {
        return nK + " " + (this.state.facet(MK) ? IK : VK) + " " + this.state.facet(cK)
      }
      updateAttrs() {
        let ww = hK(this, dx, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          dw = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(Xd) ? "true" : "false",
            class: "cm-content",
            style: `${yw.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (dw["aria-readonly"] = "true"), hK(this, xx, dw);
        let xw = this.observer.ignore((() => {
          let xw = pw(this.contentDOM, this.contentAttrs, dw),
            sw = pw(this.dom, this.editorAttrs, ww);
          return xw || sw
        }));
        return this.editorAttrs = ww, this.contentAttrs = dw, xw
      }
      showAnnouncements(ww) {
        let dw = !0;
        for (let xw of ww)
          for (let ww of xw.effects)
            if (ww.is(iK.announce)) {
              dw && (this.announceDOM.textContent = ""), dw = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = ww.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(Hx);
        let ww = this.state.facet(iK.cspNonce);
        Kw.c.mount(this.root, this.styleModules.concat(yK).reverse(), ww ? {
          nonce: ww
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(ww) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), ww) {
          if (this.measureRequests.indexOf(ww) > -1) return;
          if (null != ww.key)
            for (let dw = 0; dw < this.measureRequests.length; dw++)
              if (this.measureRequests[dw].key === ww.key) return void(this.measureRequests[dw] = ww);
          this.measureRequests.push(ww)
        }
      }
      plugin(ww) {
        let dw = this.pluginMap.get(ww);
        return (void 0 === dw || dw && dw.plugin != ww) && this.pluginMap.set(ww, dw = this.plugins.find((dw => dw.plugin == ww)) || null), dw && dw.update(this).value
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
      elementAtHeight(ww) {
        return this.readMeasured(), this.viewState.elementAtHeight(ww)
      }
      lineBlockAtHeight(ww) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(ww)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(ww) {
        return this.viewState.lineBlockAt(ww)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(ww, dw, xw) {
        return Xx(this, ww, Gx(this, ww, dw, xw))
      }
      moveByGroup(ww, dw) {
        return Xx(this, ww, Gx(this, ww, dw, (dw => function(ww, dw, xw) {
          let Kw = ww.state.charCategorizer(dw),
            ow = Kw(xw);
          return ww => {
            let dw = Kw(ww);
            return ow == sw.i.Space && (ow = dw), ow == dw
          }
        }(this, ww.head, dw))))
      }
      visualLineSide(ww, dw) {
        let xw = this.bidiSpans(ww),
          Kw = this.textDirectionAt(ww.from),
          ow = xw[dw ? xw.length - 1 : 0];
        return sw.k.cursor(ow.side(dw, Kw) + ww.from, ow.forward(!dw, Kw) ? 1 : -1)
      }
      moveToLineBoundary(ww, dw) {
        return function(ww, dw, xw, Kw) {
          let ow = ex(ww, dw.head, dw.assoc || -1),
            vw = Kw && ow.type == iw.Text && (ww.lineWrapping || ow.widgetLineBreaks) ? ww.coordsAtPos(dw.assoc < 0 && dw.head > ow.from ? dw.head - 1 : dw.head) : null;
          if (vw) {
            let dw = ww.dom.getBoundingClientRect(),
              Kw = ww.textDirectionAt(ow.from),
              Ow = ww.posAtCoords({
                x: xw == (Kw == Cd.LTR) ? dw.right - 1 : dw.left + 1,
                y: (vw.top + vw.bottom) / 2
              });
            if (null != Ow) return sw.k.cursor(Ow, xw ? -1 : 1)
          }
          return sw.k.cursor(xw ? ow.to : ow.from, xw ? -1 : 1)
        }(this, ww, dw, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(ww, dw, xw) {
        return Xx(this, ww, function(ww, dw, xw, Kw) {
          let ow = dw.head,
            vw = xw ? 1 : -1;
          if (ow == (xw ? ww.state.doc.length : 0)) return sw.k.cursor(ow, dw.assoc);
          let Ow, Ww = dw.goalColumn,
            Sw = ww.contentDOM.getBoundingClientRect(),
            Cw = ww.coordsAtPos(ow, dw.assoc || ((dw.empty ? xw : dw.head == dw.from) ? 1 : -1)),
            Hw = ww.documentTop;
          if (Cw) null == Ww && (Ww = Cw.left - Sw.left), Ow = vw < 0 ? Cw.top : Cw.bottom;
          else {
            let dw = ww.viewState.lineBlockAt(ow);
            null == Ww && (Ww = Math.min(Sw.right - Sw.left, ww.defaultCharacterWidth * (ow - dw.from))), Ow = (vw < 0 ? dw.top : dw.bottom) + Hw
          }
          let bw = Sw.left + Ww,
            mw = ww.viewState.heightOracle.textHeight >> 1,
            Dw = null !== Kw && void 0 !== Kw ? Kw : mw;
          for (let Yw = 0;; Yw += mw) {
            let dw = Ow + (Dw + Yw) * vw,
              Kw = Lx(ww, {
                x: bw,
                y: dw
              }, !1, vw);
            if (xw ? dw > Sw.bottom : dw < Sw.top) return sw.k.cursor(Kw.pos, Kw.assoc);
            let ow = ww.coordsAtPos(Kw.pos, Kw.assoc),
              Cw = ow ? (ow.top + ow.bottom) / 2 : 0;
            if (!ow || (xw ? Cw > Ow : Cw < Ow)) return sw.k.cursor(Kw.pos, Kw.assoc, void 0, Ww)
          }
        }(this, ww, dw, xw))
      }
      domAtPos(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(ww, dw)
      }
      posAtDOM(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(ww, dw)
      }
      posAtCoords(ww) {
        let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let xw = Lx(this, ww, dw);
        return xw && xw.pos
      }
      posAndSideAtCoords(ww) {
        let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), Lx(this, ww, dw)
      }
      coordsAtPos(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let xw = this.docView.coordsAt(ww, dw);
        if (!xw || xw.left == xw.right) return xw;
        let sw = this.state.doc.lineAt(ww),
          Kw = this.bidiSpans(sw);
        return Xw(xw, Kw[Vd.find(Kw, ww - sw.from, -1, dw)].dir == Cd.LTR == dw > 0)
      }
      coordsForChar(ww) {
        return this.readMeasured(), this.docView.coordsForChar(ww)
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
      textDirectionAt(ww) {
        return !this.state.facet(Qd) || ww < this.viewport.from || ww > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(ww))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(ww) {
        if (ww.length > aK) return fd(ww.length);
        let dw, xw = this.textDirectionAt(ww.from);
        for (let Kw of this.bidiCache)
          if (Kw.from == ww.from && Kw.dir == xw && (Kw.fresh || Id(Kw.isolates, dw = Wx(this, ww)))) return Kw.order;
        dw || (dw = Wx(this, ww));
        let sw = Ed(ww.text, xw, dw);
        return this.bidiCache.push(new jK(ww.from, ww.to, xw, dw, !0, sw)), sw
      }
      get hasFocus() {
        var ww;
        return (this.dom.ownerDocument.hasFocus() || yw.safari && (null === (ww = this.inputState) || void 0 === ww ? void 0 : ww.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          sd(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(ww) {
        this._root != ww && (this._root = ww, this.observer.setWindow((9 == ww.nodeType ? ww : ww.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let ww of this.plugins) ww.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var xw, Kw, ow, vw;
        return Gd.of(new ed("number" == typeof ww ? sw.k.cursor(ww) : ww, null !== (xw = dw.y) && void 0 !== xw ? xw : "nearest", null !== (Kw = dw.x) && void 0 !== Kw ? Kw : "nearest", null !== (ow = dw.yMargin) && void 0 !== ow ? ow : 5, null !== (vw = dw.xMargin) && void 0 !== vw ? vw : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: ww,
          scrollLeft: dw
        } = this.scrollDOM, xw = this.viewState.scrollAnchorAt(ww);
        return Gd.of(new ed(sw.k.cursor(xw.from), "start", "start", xw.top - ww, dw, !0))
      }
      setTabFocusMode(ww) {
        null == ww ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof ww ? this.inputState.tabFocusMode = ww ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + ww)
      }
      static domEventHandlers(ww) {
        return gd.define((() => ({})), {
          eventHandlers: ww
        })
      }
      static domEventObservers(ww) {
        return gd.define((() => ({})), {
          eventObservers: ww
        })
      }
      static theme(ww, dw) {
        let xw = Kw.c.newName(),
          sw = [cK.of(xw), Hx.of(PK(`.${xw}`, ww))];
        return dw && dw.dark && sw.push(MK.of(!0)), sw
      }
      static baseTheme(ww) {
        return sw.r.lowest(Hx.of(PK("." + nK, ww, NK)))
      }
      static findFromDOM(ww) {
        var dw;
        let xw = ww.querySelector(".cm-content"),
          sw = xw && Yx.get(xw) || Yx.get(ww);
        return (null === (dw = null === sw || void 0 === sw ? void 0 : sw.root) || void 0 === dw ? void 0 : dw.view) || null
      }
    }
    iK.styleModule = Hx, iK.inputHandler = ud, iK.clipboardInputFilter = ld, iK.clipboardOutputFilter = kd, iK.scrollHandler = zd, iK.focusChangeEffect = rd, iK.perLineTextDirection = Qd, iK.exceptionSink = hd, iK.updateListener = qd, iK.editable = Xd, iK.mouseSelectionStyle = jd, iK.dragMovesSelection = Ad, iK.clickAddsSelectionRange = Ud, iK.Nd = sx, iK.blockWrappers = Kx, iK.outerDecorations = ox, iK.atomicRanges = vx, iK.bidiIsolatedRanges = Ox, iK.cursorScrollMargin = sw.m.define({
      combine: ww => {
        let dw = 5,
          xw = 5;
        for (let sw of ww) "number" == typeof sw ? dw = xw = sw : ({
          x: dw,
          y: xw
        } = sw);
        return {
          x: dw,
          y: xw
        }
      }
    }), iK.scrollMargins = Sx, iK.darkTheme = MK, iK.cspNonce = sw.m.define({
      combine: ww => ww.length ? ww[0] : ""
    }), iK.contentAttributes = xx, iK.editorAttributes = dx, iK.lineWrapping = iK.contentAttributes.of({
      class: "cm-lineWrapping"
    }), iK.announce = sw.B.define();
    const aK = 4096,
      AK = {};
    class jK {
      constructor(ww, dw, xw, sw, Kw, ow) {
        this.from = ww, this.to = dw, this.dir = xw, this.isolates = sw, this.fresh = Kw, this.order = ow
      }
      static update(ww, dw) {
        if (dw.empty && !ww.some((ww => ww.fresh))) return ww;
        let xw = [],
          sw = ww.length ? ww[ww.length - 1].dir : Cd.LTR;
        for (let Kw = Math.max(0, ww.length - 10); Kw < ww.length; Kw++) {
          let ow = ww[Kw];
          ow.dir != sw || dw.touchesRange(ow.from, ow.to) || xw.push(new jK(dw.mapPos(ow.from, 1), dw.mapPos(ow.to, -1), ow.dir, ow.isolates, !1, ow.order))
        }
        return xw
      }
    }

    function hK(ww, dw, xw) {
      for (let sw = ww.state.facet(dw), Kw = sw.length - 1; Kw >= 0; Kw--) {
        let dw = sw[Kw],
          ow = "function" == typeof dw ? dw(ww) : dw;
        ow && Ew(ow, xw)
      }
      return xw
    }
    const qK = yw.mac ? "mac" : yw.windows ? "win" : yw.linux ? "linux" : "key";

    function uK(ww, dw, xw) {
      return dw.altKey && (ww = "Alt-" + ww), dw.ctrlKey && (ww = "Ctrl-" + ww), dw.metaKey && (ww = "Meta-" + ww), !1 !== xw && dw.shiftKey && (ww = "Shift-" + ww), ww
    }
    const rK = sw.r.default(iK.domEventHandlers({
        keydown: (ww, dw) => FK(QK(dw.state), ww, dw, "editor")
      })),
      lK = sw.m.define({
        enables: rK
      }),
      kK = new WeakMap;

    function QK(ww) {
      let dw = ww.facet(lK),
        xw = kK.get(dw);
      return xw || kK.set(dw, xw = function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qK,
          xw = Object.create(null),
          sw = Object.create(null),
          Kw = (ww, dw) => {
            let xw = sw[ww];
            if (null == xw) sw[ww] = dw;
            else if (xw != dw) throw new Error("Key binding " + ww + " is used both as a regular binding and as a multi-stroke prefix")
          },
          ow = (ww, sw, ow, vw, Ow) => {
            var Ww, Sw;
            let Cw = xw[ww] || (xw[ww] = Object.create(null)),
              Hw = sw.split(/ (?!$)/).map((ww => function(ww, dw) {
                const xw = ww.split(/-(?!$)/);
                let sw, Kw, ow, vw, Ow = xw[xw.length - 1];
                "Space" == Ow && (Ow = " ");
                for (let Ww = 0; Ww < xw.length - 1; ++Ww) {
                  const ww = xw[Ww];
                  if (/^(cmd|meta|m)$/i.test(ww)) vw = !0;
                  else if (/^a(lt)?$/i.test(ww)) sw = !0;
                  else if (/^(c|ctrl|control)$/i.test(ww)) Kw = !0;
                  else if (/^s(hift)?$/i.test(ww)) ow = !0;
                  else {
                    if (!/^mod$/i.test(ww)) throw new Error("Unrecognized modifier name: " + ww);
                    "mac" == dw ? vw = !0 : Kw = !0
                  }
                }
                return sw && (Ow = "Alt-" + Ow), Kw && (Ow = "Ctrl-" + Ow), vw && (Ow = "Meta-" + Ow), ow && (Ow = "Shift-" + Ow), Ow
              }(ww, dw)));
            for (let dw = 1; dw < Hw.length; dw++) {
              let xw = Hw.slice(0, dw).join(" ");
              Kw(xw, !0), Cw[xw] || (Cw[xw] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [dw => {
                  let sw = zK = {
                    view: dw,
                    prefix: xw,
                    scope: ww
                  };
                  return setTimeout((() => {
                    zK == sw && (zK = null)
                  }), eK), !0
                }]
              })
            }
            let bw = Hw.join(" ");
            Kw(bw, !1);
            let mw = Cw[bw] || (Cw[bw] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (Sw = null === (Ww = Cw._any) || void 0 === Ww ? void 0 : Ww.run) || void 0 === Sw ? void 0 : Sw.slice()) || []
            });
            ow && mw.run.push(ow), vw && (mw.preventDefault = !0), Ow && (mw.stopPropagation = !0)
          };
        for (let vw of ww) {
          let ww = vw.scope ? vw.scope.split(" ") : ["editor"];
          if (vw.any)
            for (let dw of ww) {
              let ww = xw[dw] || (xw[dw] = Object.create(null));
              ww._any || (ww._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: sw
              } = vw;
              for (let dw in ww) ww[dw].run.push((ww => sw(ww, GK)))
            }
          let sw = vw[dw] || vw.key;
          if (sw)
            for (let dw of ww) ow(dw, sw, vw.run, vw.preventDefault, vw.stopPropagation), vw.shift && ow(dw, "Shift-" + sw, vw.shift, vw.preventDefault, vw.stopPropagation)
        }
        return xw
      }(dw.reduce(((ww, dw) => ww.concat(dw)), []))), xw
    }

    function RK(ww, dw, xw) {
      return FK(QK(ww.state), dw, ww, xw)
    }
    let zK = null;
    const eK = 4e3;
    let GK = null;

    function FK(ww, dw, xw, Kw) {
      GK = dw;
      let Sw = function(ww) {
          var dw = !(Ow && ww.metaKey && ww.shiftKey && !ww.ctrlKey && !ww.altKey || Ww && ww.shiftKey && ww.key && 1 == ww.key.length || "Unidentified" == ww.key) && ww.key || (ww.shiftKey ? vw : ow)[ww.keyCode] || ww.key || "Unidentified";
          return "Esc" == dw && (dw = "Escape"), "Del" == dw && (dw = "Delete"), "Left" == dw && (dw = "ArrowLeft"), "Up" == dw && (dw = "ArrowUp"), "Right" == dw && (dw = "ArrowRight"), "Down" == dw && (dw = "ArrowDown"), dw
        }(dw),
        Cw = (0, sw.K)(Sw, 0),
        Hw = (0, sw.O)(Cw) == Sw.length && " " != Sw,
        bw = "",
        mw = !1,
        Dw = !1,
        Yw = !1;
      zK && zK.view == xw && zK.scope == Kw && (bw = zK.prefix + " ", ts.indexOf(dw.keyCode) < 0 && (Dw = !0, zK = null));
      let tw, Mw, nw = new Set,
        Vw = ww => {
          if (ww) {
            for (let dw of ww.run)
              if (!nw.has(dw) && (nw.add(dw), dw(xw))) return ww.stopPropagation && (Yw = !0), !0;
            ww.preventDefault && (ww.stopPropagation && (Yw = !0), Dw = !0)
          }
          return !1
        },
        Iw = ww[Kw];
      return Iw && (Vw(Iw[bw + uK(Sw, dw, !Hw)]) ? mw = !0 : !Hw || !(dw.altKey || dw.metaKey || dw.ctrlKey) || yw.windows && dw.ctrlKey && dw.altKey || yw.mac && dw.altKey && !dw.ctrlKey && !dw.metaKey || !(tw = ow[dw.keyCode]) || tw == Sw ? Hw && dw.shiftKey && Vw(Iw[bw + uK(Sw, dw, !0)]) && (mw = !0) : (Vw(Iw[bw + uK(tw, dw, !0)]) || dw.shiftKey && (Mw = vw[dw.keyCode]) != Sw && Mw != tw && Vw(Iw[bw + uK(Mw, dw, !1)])) && (mw = !0), !mw && Vw(Iw._any) && (mw = !0)), Dw && (mw = !0), mw && Yw && dw.stopPropagation(), GK = null, mw
    }
    class ZK {
      constructor(ww, dw, xw, sw, Kw) {
        this.className = ww, this.left = dw, this.top = xw, this.width = sw, this.height = Kw
      }
      draw() {
        let ww = document.createElement("div");
        return ww.className = this.className, this.adjust(ww), ww
      }
      update(ww, dw) {
        return dw.className == this.className && (this.adjust(ww), !0)
      }
      adjust(ww) {
        ww.style.left = this.left + "px", ww.style.top = this.top + "px", null != this.width && (ww.style.width = this.width + "px"), ww.style.height = this.height + "px"
      }
      eq(ww) {
        return this.left == ww.left && this.top == ww.top && this.width == ww.width && this.height == ww.height && this.className == ww.className
      }
      static forRange(ww, dw, xw) {
        if (xw.empty) {
          let sw = ww.coordsAtPos(xw.head, xw.assoc || 1);
          if (!sw) return [];
          let Kw = XK(ww);
          return [new ZK(dw, sw.left - Kw.left, sw.top - Kw.top, null, sw.bottom - sw.top)]
        }
        return function(ww, dw, xw) {
          if (xw.to <= ww.viewport.from || xw.from >= ww.viewport.to) return [];
          let sw = Math.max(xw.from, ww.viewport.from),
            Kw = Math.min(xw.to, ww.viewport.to),
            ow = ww.textDirection == Cd.LTR,
            vw = ww.contentDOM,
            Ow = vw.getBoundingClientRect(),
            Ww = XK(ww),
            Sw = vw.querySelector(".cm-line"),
            Cw = Sw && window.getComputedStyle(Sw),
            Hw = Ow.left + (Cw ? parseInt(Cw.paddingLeft) + Math.min(0, parseInt(Cw.textIndent)) : 0),
            bw = Ow.right - (Cw ? parseInt(Cw.paddingRight) : 0),
            mw = ex(ww, sw, 1),
            Dw = ex(ww, Kw, -1),
            Yw = mw.type == iw.Text ? mw : null,
            tw = Dw.type == iw.Text ? Dw : null;
          Yw && (ww.lineWrapping || mw.widgetLineBreaks) && (Yw = BK(ww, sw, 1, Yw));
          tw && (ww.lineWrapping || Dw.widgetLineBreaks) && (tw = BK(ww, Kw, -1, tw));
          if (Yw && tw && Yw.from == tw.from && Yw.to == tw.to) return nw(Vw(xw.from, xw.to, Yw));
          {
            let dw = Yw ? Vw(xw.from, null, Yw) : Iw(mw, !1),
              sw = tw ? Vw(null, xw.to, tw) : Iw(Dw, !0),
              Kw = [];
            return (Yw || mw).to < (tw || Dw).from - (Yw && tw ? 1 : 0) || mw.widgetLineBreaks > 1 && dw.bottom + ww.defaultLineHeight / 2 < sw.top ? Kw.push(Mw(Hw, dw.bottom, bw, sw.top)) : dw.bottom < sw.top && ww.elementAtHeight((dw.bottom + sw.top) / 2).type == iw.Text && (dw.bottom = sw.top = (dw.bottom + sw.top) / 2), nw(dw).concat(Kw).concat(nw(sw))
          }

          function Mw(ww, xw, sw, Kw) {
            return new ZK(dw, ww - Ww.left, xw - Ww.top, Math.max(0, sw - ww), Kw - xw)
          }

          function nw(ww) {
            let {
              top: dw,
              bottom: xw,
              horizontal: sw
            } = ww, Kw = [];
            for (let ow = 0; ow < sw.length; ow += 2) Kw.push(Mw(sw[ow], dw, sw[ow + 1], xw));
            return Kw
          }

          function Vw(dw, xw, sw) {
            let Kw = 1e9,
              vw = -1e9,
              Ow = [];

            function Ww(dw, xw, Ww, Sw, Cw) {
              let mw = ww.coordsAtPos(dw, dw == sw.to ? -2 : 2),
                Dw = ww.coordsAtPos(Ww, Ww == sw.from ? 2 : -2);
              mw && Dw && (Kw = Math.min(mw.top, Dw.top, Kw), vw = Math.max(mw.bottom, Dw.bottom, vw), Cw == Cd.LTR ? Ow.push(ow && xw ? Hw : mw.left, ow && Sw ? bw : Dw.right) : Ow.push(!ow && Sw ? Hw : Dw.left, !ow && xw ? bw : mw.right))
            }
            let Sw = null !== dw && void 0 !== dw ? dw : sw.from,
              Cw = null !== xw && void 0 !== xw ? xw : sw.to;
            for (let ow of ww.Sxw)
              if (ow.to > Sw && ow.from < Cw)
                for (let sw = Math.max(ow.from, Sw), Kw = Math.min(ow.to, Cw);;) {
                  let ow = ww.state.doc.lineAt(sw);
                  for (let vw of ww.bidiSpans(ow)) {
                    let ww = vw.from + ow.from,
                      Ow = vw.to + ow.from;
                    if (ww >= Kw) break;
                    Ow > sw && Ww(Math.max(ww, sw), null == dw && ww <= Sw, Math.min(Ow, Kw), null == xw && Ow >= Cw, vw.dir)
                  }
                  if (sw = ow.to + 1, sw >= Kw) break
                }
            return 0 == Ow.length && Ww(Sw, null == dw, Cw, null == xw, ww.textDirection), {
              top: Kw,
              bottom: vw,
              horizontal: Ow
            }
          }

          function Iw(ww, dw) {
            let xw = Ow.top + (dw ? ww.top : ww.bottom);
            return {
              top: xw,
              bottom: xw,
              horizontal: []
            }
          }
        }(ww, dw, xw)
      }
    }

    function XK(ww) {
      let dw = ww.scrollDOM.getBoundingClientRect();
      return {
        left: (ww.textDirection == Cd.LTR ? dw.left : dw.right - ww.scrollDOM.clientWidth * ww.scaleX) - ww.scrollDOM.scrollLeft * ww.scaleX,
        top: dw.top - ww.scrollDOM.scrollTop * ww.scaleY
      }
    }

    function BK(ww, dw, xw, sw) {
      let Kw = ww.coordsAtPos(dw, 2 * xw);
      if (!Kw) return sw;
      let ow = ww.dom.getBoundingClientRect(),
        vw = (Kw.top + Kw.bottom) / 2,
        Ow = ww.posAtCoords({
          x: ow.left + 1,
          y: vw
        }),
        Ww = ww.posAtCoords({
          x: ow.right - 1,
          y: vw
        });
      return null == Ow || null == Ww ? sw : {
        from: Math.max(sw.from, Math.min(Ow, Ww)),
        to: Math.min(sw.to, Math.max(Ow, Ww))
      }
    }
    class LK {
      constructor(ww, dw) {
        this.view = ww, this.layer = dw, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = ww.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), dw.above && this.dom.classList.add("cm-layer-above"), dw.class && this.dom.classList.add(dw.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(ww.state), ww.requestMeasure(this.measureReq), dw.mount && dw.mount(this.dom, ww)
      }
      update(ww) {
        ww.startState.facet(gK) != ww.state.facet(gK) && this.setOrder(ww.state), (this.layer.update(ww, this.dom) || ww.geometryChanged) && (this.scale(), ww.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(ww) {
        !1 !== this.layer.updateOnDocViewUpdate && ww.requestMeasure(this.measureReq)
      }
      setOrder(ww) {
        let dw = 0,
          xw = ww.facet(gK);
        for (; dw < xw.length && xw[dw] != this.layer;) dw++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - dw)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: ww,
          scaleY: dw
        } = this.view;
        ww == this.scaleX && dw == this.scaleY || (this.scaleX = ww, this.scaleY = dw, this.dom.style.transform = `scale(${1/ww}, ${1/dw})`)
      }
      draw(ww) {
        if (ww.length != this.drawn.length || ww.some(((ww, dw) => {
            return xw = ww, sw = this.drawn[dw], !(xw.constructor == sw.constructor && xw.eq(sw));
            var xw, sw
          }))) {
          let dw = this.dom.firstChild,
            xw = 0;
          for (let sw of ww) sw.update && dw && sw.constructor && this.drawn[xw].constructor && sw.update(dw, this.drawn[xw]) ? (dw = dw.nextSibling, xw++) : this.dom.insertBefore(sw.draw(), dw);
          for (; dw;) {
            let ww = dw.nextSibling;
            dw.remove(), dw = ww
          }
          this.drawn = ww, yw.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const gK = sw.m.define();

    function wo(ww) {
      return [gd.define((dw => new LK(dw, ww))), gK.of(ww)]
    }
    const xo = sw.m.define({
      combine: ww => (0, sw.Q)(ww, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (ww, dw) => Math.min(ww, dw),
        drawRangeCursor: (ww, dw) => ww || dw
      })
    });

    function so() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [xo.of(ww), oo, Oo, Wo, Rd.of(!0)]
    }

    function Ko(ww) {
      return ww.startState.facet(xo) != ww.state.facet(xo)
    }
    const oo = wo({
      above: !0,
      markers(ww) {
        let {
          state: dw
        } = ww, xw = dw.facet(xo), Kw = [];
        for (let ow of dw.selection.Fb) {
          let vw = ow == dw.selection.main;
          if (ow.empty || xw.drawRangeCursor && !(vw && yw.ios && xw.iosSelectionHandles)) {
            let dw = vw ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              xw = ow.empty ? ow : sw.k.cursor(ow.head, ow.assoc);
            for (let sw of ZK.forRange(ww, dw, xw)) Kw.push(sw)
          }
        }
        return Kw
      },
      update(ww, dw) {
        ww.transactions.some((ww => ww.selection)) && (dw.style.animationName = "cm-blink" == dw.style.animationName ? "cm-blink2" : "cm-blink");
        let xw = Ko(ww);
        return xw && vo(ww.state, dw), ww.docChanged || ww.selectionSet || xw
      },
      mount(ww, dw) {
        vo(dw.state, ww)
      },
      class: "cm-cursorLayer"
    });

    function vo(ww, dw) {
      dw.style.animationDuration = ww.facet(xo).cursorBlinkRate + "ms"
    }
    const Oo = wo({
        above: !1,
        markers(ww) {
          let dw = [],
            {
              main: xw,
              Fb: Kw
            } = ww.state.selection;
          for (let sw of Kw)
            if (!sw.empty)
              for (let xw of ZK.forRange(ww, "cm-selectionBackground", sw)) dw.push(xw);
          if (yw.ios && !xw.empty && ww.state.facet(xo).iosSelectionHandles) {
            for (let Kw of ZK.forRange(ww, "cm-selectionHandle cm-selectionHandle-start", sw.k.cursor(xw.from, 1))) dw.push(Kw);
            for (let Kw of ZK.forRange(ww, "cm-selectionHandle cm-selectionHandle-end", sw.k.cursor(xw.to, 1))) dw.push(Kw)
          }
          return dw
        },
        update: (ww, dw) => ww.docChanged || ww.selectionSet || ww.viewportChanged || Ko(ww),
        class: "cm-selectionLayer"
      }),
      Wo = sw.r.highest(iK.theme({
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
      So = sw.B.define({
        map: (ww, dw) => null == ww ? null : dw.mapPos(ww)
      }),
      Co = sw.F.define({
        create: () => null,
        update: (ww, dw) => (null != ww && (ww = dw.changes.mapPos(ww)), dw.effects.reduce(((ww, dw) => dw.is(So) ? dw.value : ww), ww))
      }),
      Ho = gd.fromClass(class {
        constructor(ww) {
          this.view = ww, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(ww) {
          var dw;
          let xw = ww.state.field(Co);
          null == xw ? null != this.cursor && (null === (dw = this.cursor) || void 0 === dw || dw.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (ww.startState.field(Co) != xw || ww.docChanged || ww.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: ww
          } = this, dw = ww.state.field(Co), xw = null != dw && ww.coordsAtPos(dw);
          if (!xw) return null;
          let sw = ww.scrollDOM.getBoundingClientRect();
          return {
            left: xw.left - sw.left + ww.scrollDOM.scrollLeft * ww.scaleX,
            top: xw.top - sw.top + ww.scrollDOM.scrollTop * ww.scaleY,
            height: xw.bottom - xw.top
          }
        }
        drawCursor(ww) {
          if (this.cursor) {
            let {
              scaleX: dw,
              scaleY: xw
            } = this.view;
            ww ? (this.cursor.style.left = ww.left / dw + "px", this.cursor.style.top = ww.top / xw + "px", this.cursor.style.height = ww.height / xw + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(ww) {
          this.view.state.field(Co) != ww && this.view.dispatch({
            effects: So.of(ww)
          })
        }
      }, {
        eventObservers: {
          dragover(ww) {
            this.setDropPos(this.view.posAtCoords({
              x: ww.clientX,
              y: ww.clientY
            }))
          },
          dragleave(ww) {
            ww.target != this.view.contentDOM && this.view.contentDOM.contains(ww.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function bo() {
      return [Co, Ho]
    }

    function mo(ww, dw, xw, sw, Kw) {
      dw.lastIndex = 0;
      for (let ow, vw = ww.iterRange(xw, sw), Ow = xw; !vw.next().done; Ow += vw.value.length)
        if (!vw.lineBreak)
          for (; ow = dw.exec(vw.value);) Kw(Ow + ow.index, ow)
    }
    class Do {
      constructor(ww) {
        const {
          regexp: dw,
          decoration: xw,
          decorate: sw,
          boundary: Kw,
          maxLength: ow = 1e3
        } = ww;
        if (!dw.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = dw, sw) this.addMatch = (ww, dw, xw, Kw) => sw(Kw, xw, xw + ww[0].length, ww, dw);
        else if ("function" == typeof xw) this.addMatch = (ww, dw, sw, Kw) => {
          let ow = xw(ww, dw, sw);
          ow && Kw(sw, sw + ww[0].length, ow)
        };
        else {
          if (!xw) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (ww, dw, sw, Kw) => Kw(sw, sw + ww[0].length, xw)
        }
        this.boundary = Kw, this.maxLength = ow
      }
      createDeco(ww) {
        let dw = new sw.u,
          xw = dw.add.bind(dw);
        for (let {
            from: sw,
            to: Kw
          }
          of
          function(ww, dw) {
            let xw = ww.Sxw;
            if (1 == xw.length && xw[0].from == ww.viewport.from && xw[0].to == ww.viewport.to) return xw;
            let sw = [];
            for (let {
                from: Kw,
                to: ow
              }
              of xw) Kw = Math.max(ww.state.doc.lineAt(Kw).from, Kw - dw), ow = Math.min(ww.state.doc.lineAt(ow).to, ow + dw), sw.length && sw[sw.length - 1].to >= Kw ? sw[sw.length - 1].to = ow : sw.push({
              from: Kw,
              to: ow
            });
            return sw
          }(ww, this.maxLength)) mo(ww.state.doc, this.regexp, sw, Kw, ((dw, sw) => this.addMatch(sw, ww, dw, xw)));
        return dw.finish()
      }
      updateDeco(ww, dw) {
        let xw = 1e9,
          sw = -1;
        return ww.docChanged && ww.changes.iterChanges(((dw, Kw, ow, vw) => {
          vw >= ww.view.viewport.from && ow <= ww.view.viewport.to && (xw = Math.min(ow, xw), sw = Math.max(vw, sw))
        })), ww.viewportMoved || sw - xw > 1e3 ? this.createDeco(ww.view) : sw > -1 ? this.updateRange(ww.view, dw.map(ww.changes), xw, sw) : dw
      }
      updateRange(ww, dw, xw, sw) {
        for (let Kw of ww.Sxw) {
          let ow = Math.max(Kw.from, xw),
            vw = Math.min(Kw.to, sw);
          if (vw >= ow) {
            let xw = ww.state.doc.lineAt(ow),
              sw = xw.to < vw ? ww.state.doc.lineAt(vw) : xw,
              Ow = Math.max(Kw.from, xw.from),
              Ww = Math.min(Kw.to, sw.to);
            if (this.boundary) {
              for (; ow > xw.from; ow--)
                if (this.boundary.test(xw.text[ow - 1 - xw.from])) {
                  Ow = ow;
                  break
                } for (; vw < sw.to; vw++)
                if (this.boundary.test(sw.text[vw - sw.from])) {
                  Ww = vw;
                  break
                }
            }
            let Sw, Cw = [],
              Hw = (ww, dw, xw) => Cw.push(xw.range(ww, dw));
            if (xw == sw)
              for (this.regexp.lastIndex = Ow - xw.from;
                (Sw = this.regexp.exec(xw.text)) && Sw.index < Ww - xw.from;) this.addMatch(Sw, ww, Sw.index + xw.from, Hw);
            else mo(ww.state.doc, this.regexp, Ow, Ww, ((dw, xw) => this.addMatch(xw, ww, dw, Hw)));
            dw = dw.update({
              filterFrom: Ow,
              filterTo: Ww,
              filter: (ww, dw) => ww < Ow || dw > Ww,
              add: Cw
            })
          }
        }
        return dw
      }
    }
    const Yo = null != /x/.unicode ? "gu" : "g",
      to = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", Yo),
      co = {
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
    let Mo = null;
    const no = sw.m.define({
      combine(ww) {
        let dw = (0, sw.Q)(ww, {
          render: null,
          specialChars: to,
          addSpecialChars: null
        });
        return (dw.replaceTabs = ! function() {
          var ww;
          if (null == Mo && "undefined" != typeof document && document.body) {
            let dw = document.body.style;
            Mo = null != (null !== (ww = dw.tabSize) && void 0 !== ww ? ww : dw.MozTabSize)
          }
          return Mo || !1
        }()) && (dw.specialChars = new RegExp("\t|" + dw.specialChars.source, Yo)), dw.addSpecialChars && (dw.specialChars = new RegExp(dw.specialChars.source + "|" + dw.addSpecialChars.source, Yo)), dw
      }
    });

    function Vo() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [no.of(ww), Io || (Io = gd.fromClass(class {
        constructor(ww) {
          this.view = ww, this.Nd = aw.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(ww.state.facet(no)), this.Nd = this.decorator.createDeco(ww)
        }
        makeDecorator(ww) {
          return new Do({
            regexp: ww.specialChars,
            decoration: (dw, xw, Kw) => {
              let {
                doc: ow
              } = xw.state, vw = (0, sw.K)(dw[0], 0);
              if (9 == vw) {
                let ww = ow.lineAt(Kw),
                  dw = xw.state.tabSize,
                  vw = (0, sw.T)(ww.text, dw, Kw - ww.from);
                return aw.replace({
                  widget: new Po((dw - vw % dw) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[vw] || (this.decorationCache[vw] = aw.replace({
                widget: new No(ww, vw)
              }))
            },
            boundary: ww.replaceTabs ? void 0 : /[^]/
          })
        }
        update(ww) {
          let dw = ww.state.facet(no);
          ww.startState.facet(no) != dw ? (this.decorator = this.makeDecorator(dw), this.Nd = this.decorator.createDeco(ww.view)) : this.Nd = this.decorator.updateDeco(ww, this.Nd)
        }
      }, {
        Nd: ww => ww.Nd
      }))]
    }
    let Io = null;
    class No extends Uw {
      constructor(ww, dw) {
        super(), this.options = ww, this.code = dw
      }
      eq(ww) {
        return ww.code == this.code
      }
      toDOM(ww) {
        let dw = function(ww) {
            return ww >= 32 ? "\u2022" : 10 == ww ? "\u2424" : String.fromCharCode(9216 + ww)
          }(this.code),
          xw = ww.state.phrase("Control character") + " " + (co[this.code] || "0x" + this.code.toString(16)),
          sw = this.options.render && this.options.render(this.code, xw, dw);
        if (sw) return sw;
        let Kw = document.createElement("span");
        return Kw.textContent = dw, Kw.title = xw, Kw.setAttribute("aria-label", xw), Kw.className = "cm-specialChar", Kw
      }
      ignoreEvent() {
        return !1
      }
    }
    class Po extends Uw {
      constructor(ww) {
        super(), this.width = ww
      }
      eq(ww) {
        return ww.width == this.width
      }
      toDOM() {
        let ww = document.createElement("span");
        return ww.textContent = "\t", ww.className = "cm-tab", ww.style.width = this.width + "px", ww
      }
      ignoreEvent() {
        return !1
      }
    }

    function yo() {
      return fo
    }
    const Eo = aw.line({
        class: "cm-activeLine"
      }),
      fo = gd.fromClass(class {
        constructor(ww) {
          this.Nd = this.getDeco(ww)
        }
        update(ww) {
          (ww.docChanged || ww.selectionSet) && (this.Nd = this.getDeco(ww.view))
        }
        getDeco(ww) {
          let dw = -1,
            xw = [];
          for (let sw of ww.state.selection.Fb) {
            let Kw = ww.lineBlockAt(sw.head);
            Kw.from > dw && (xw.push(Eo.range(Kw.from)), dw = Kw.from)
          }
          return aw.set(xw)
        }
      }, {
        Nd: ww => ww.Nd
      });
    class Jo extends Uw {
      constructor(ww) {
        super(), this.content = ww
      }
      toDOM(ww) {
        let dw = document.createElement("span");
        return dw.className = "cm-placeholder", dw.style.pointerEvents = "none", dw.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(ww) : this.content.cloneNode(!0)), dw.setAttribute("aria-hidden", "true"), dw
      }
      coordsAt(ww) {
        let dw = ww.firstChild ? Rw(ww.firstChild) : [];
        if (!dw.length) return null;
        let xw = window.getComputedStyle(ww.parentNode),
          sw = Xw(dw[0], "rtl" != xw.direction),
          Kw = parseInt(xw.lineHeight);
        return sw.bottom - sw.top > 1.5 * Kw ? {
          left: sw.left,
          right: sw.right,
          top: sw.top,
          bottom: sw.top + Kw
        } : sw
      }
      ignoreEvent() {
        return !1
      }
    }

    function po(ww) {
      let dw = gd.fromClass(class {
        constructor(dw) {
          this.view = dw, this.placeholder = ww ? aw.set([aw.widget({
            widget: new Jo(ww),
            side: 1
          }).range(0)]) : aw.none
        }
        get Nd() {
          return this.view.state.doc.length ? aw.none : this.placeholder
        }
      }, {
        Nd: ww => ww.Nd
      });
      return "string" == typeof ww ? [dw, iK.contentAttributes.of({
        "aria-placeholder": ww
      })] : dw
    }
    const To = 2e3;

    function Uo(ww, dw) {
      let xw = ww.posAtCoords({
          x: dw.clientX,
          y: dw.clientY
        }, !1),
        Kw = ww.state.doc.lineAt(xw),
        ow = xw - Kw.from,
        vw = ow > To ? -1 : ow == Kw.length ? function(ww, dw) {
          let xw = ww.coordsAtPos(ww.viewport.from);
          return xw ? Math.round(Math.abs((xw.left - dw) / ww.defaultCharacterWidth)) : -1
        }(ww, dw.clientX) : (0, sw.T)(Kw.text, ww.state.tabSize, xw - Kw.from);
      return {
        line: Kw.number,
        col: vw,
        off: ow
      }
    }

    function io(ww, dw) {
      let xw = Uo(ww, dw),
        Kw = ww.state.selection;
      return xw ? {
        update(ww) {
          if (ww.docChanged) {
            let dw = ww.changes.mapPos(ww.startState.doc.line(xw.line).from),
              sw = ww.state.doc.lineAt(dw);
            xw = {
              line: sw.number,
              col: xw.col,
              off: Math.min(xw.off, sw.length)
            }, Kw = Kw.map(ww.changes)
          }
        },
        get(dw, ow, vw) {
          let Ow = Uo(ww, dw);
          if (!Ow) return Kw;
          let Ww = function(ww, dw, xw) {
            let Kw = Math.min(dw.line, xw.line),
              ow = Math.max(dw.line, xw.line),
              vw = [];
            if (dw.off > To || xw.off > To || dw.col < 0 || xw.col < 0) {
              let Ow = Math.min(dw.off, xw.off),
                Ww = Math.max(dw.off, xw.off);
              for (let dw = Kw; dw <= ow; dw++) {
                let xw = ww.doc.line(dw);
                xw.length <= Ww && vw.push(sw.k.range(xw.from + Ow, xw.to + Ww))
              }
            } else {
              let Ow = Math.min(dw.col, xw.col),
                Ww = Math.max(dw.col, xw.col);
              for (let dw = Kw; dw <= ow; dw++) {
                let xw = ww.doc.line(dw),
                  Kw = (0, sw.Y)(xw.text, Ow, ww.tabSize, !0);
                if (Kw < 0) vw.push(sw.k.cursor(xw.to));
                else {
                  let dw = (0, sw.Y)(xw.text, Ww, ww.tabSize);
                  vw.push(sw.k.range(xw.from + Kw, xw.from + dw))
                }
              }
            }
            return vw
          }(ww.state, xw, Ow);
          return Ww.length ? vw ? sw.k.create(Ww.concat(Kw.Fb)) : sw.k.create(Ww) : Kw
        }
      } : null
    }

    function ao(ww) {
      let dw = (null === ww || void 0 === ww ? void 0 : ww.eventFilter) || (ww => ww.altKey && 0 == ww.button);
      return iK.mouseSelectionStyle.of(((ww, xw) => dw(xw) ? io(ww, xw) : null))
    }
    const Ao = {
        Alt: [18, ww => !!ww.altKey],
        Control: [17, ww => !!ww.ctrlKey],
        Shift: [16, ww => !!ww.shiftKey],
        Meta: [91, ww => !!ww.metaKey]
      },
      jo = {
        style: "cursor: crosshair"
      };

    function ho() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [dw, xw] = Ao[ww.key || "Alt"],
        sw = gd.fromClass(class {
          constructor(ww) {
            this.view = ww, this.isDown = !1
          }
          set(ww) {
            this.isDown != ww && (this.isDown = ww, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(ww) {
              this.set(ww.keyCode == dw || xw(ww))
            },
            keyup(ww) {
              ww.keyCode != dw && xw(ww) || this.set(!1)
            },
            mousemove(ww) {
              this.set(xw(ww))
            }
          }
        });
      return [sw, iK.contentAttributes.of((ww => {
        var dw;
        return (null === (dw = ww.plugin(sw)) || void 0 === dw ? void 0 : dw.isDown) ? jo : null
      }))]
    }
    const qo = "-10000px";
    class uo {
      constructor(ww, dw, xw, sw) {
        this.facet = dw, this.createTooltipView = xw, this.removeTooltipView = sw, this.input = ww.state.facet(dw), this.tooltips = this.input.filter((ww => ww));
        let Kw = null;
        this.tooltipViews = this.tooltips.map((ww => Kw = xw(ww, Kw)))
      }
      update(ww, dw) {
        var xw;
        let sw = ww.state.facet(this.facet),
          Kw = sw.filter((ww => ww));
        if (sw === this.input) {
          for (let dw of this.tooltipViews) dw.update && dw.update(ww);
          return !1
        }
        let ow = [],
          vw = dw ? [] : null;
        for (let Ow = 0; Ow < Kw.length; Ow++) {
          let xw = Kw[Ow],
            sw = -1;
          if (xw) {
            for (let ww = 0; ww < this.tooltips.length; ww++) {
              let dw = this.tooltips[ww];
              dw && dw.create == xw.create && (sw = ww)
            }
            if (sw < 0) ow[Ow] = this.createTooltipView(xw, Ow ? ow[Ow - 1] : null), vw && (vw[Ow] = !!xw.above);
            else {
              let xw = ow[Ow] = this.tooltipViews[sw];
              vw && (vw[Ow] = dw[sw]), xw.update && xw.update(ww)
            }
          }
        }
        for (let Ow of this.tooltipViews) ow.indexOf(Ow) < 0 && (this.removeTooltipView(Ow), null === (xw = Ow.destroy) || void 0 === xw || xw.call(Ow));
        return dw && (vw.forEach(((ww, xw) => dw[xw] = ww)), dw.length = vw.length), this.input = sw, this.tooltips = Kw, this.tooltipViews = ow, !0
      }
    }

    function ro(ww) {
      let dw = ww.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: dw.clientHeight,
        right: dw.clientWidth
      }
    }
    const ko = sw.m.define({
        combine: ww => {
          var dw, xw, sw;
          return {
            position: yw.ios ? "absolute" : (null === (dw = ww.find((ww => ww.position))) || void 0 === dw ? void 0 : dw.position) || "fixed",
            parent: (null === (xw = ww.find((ww => ww.parent))) || void 0 === xw ? void 0 : xw.parent) || null,
            tooltipSpace: (null === (sw = ww.find((ww => ww.tooltipSpace))) || void 0 === sw ? void 0 : sw.tooltipSpace) || ro
          }
        }
      }),
      Qo = new WeakMap,
      Ro = gd.fromClass(class {
        constructor(ww) {
          this.view = ww, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let dw = ww.state.facet(ko);
          this.position = dw.position, this.parent = dw.parent, this.classes = ww.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new uo(ww, Fo, ((ww, dw) => this.createTooltip(ww, dw)), (ww => {
            this.resizeObserver && this.resizeObserver.unobserve(ww.dom), ww.dom.remove()
          })), this.above = this.manager.tooltips.map((ww => !!ww.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((ww => {
            Date.now() > this.lastTransaction - 50 && ww.length > 0 && ww[ww.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), ww.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let ww of this.manager.tooltipViews) this.intersectionObserver.observe(ww.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(ww) {
          ww.transactions.length && (this.lastTransaction = Date.now());
          let dw = this.manager.update(ww, this.above);
          dw && this.observeIntersection();
          let xw = dw || ww.geometryChanged,
            sw = ww.state.facet(ko);
          if (sw.position != this.position && !this.madeAbsolute) {
            this.position = sw.position;
            for (let ww of this.manager.tooltipViews) ww.dom.style.position = this.position;
            xw = !0
          }
          if (sw.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = sw.parent, this.createContainer();
            for (let ww of this.manager.tooltipViews) this.container.appendChild(ww.dom);
            xw = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          xw && this.maybeMeasure()
        }
        createTooltip(ww, dw) {
          let xw = ww.create(this.view),
            sw = dw ? dw.dom : null;
          if (xw.dom.classList.add("cm-tooltip"), ww.arrow && !xw.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let ww = document.createElement("div");
            ww.className = "cm-tooltip-arrow", xw.dom.appendChild(ww)
          }
          return xw.dom.style.position = this.position, xw.dom.style.top = qo, xw.dom.style.left = "0px", this.container.insertBefore(xw.dom, sw), xw.mount && xw.mount(this.view), this.resizeObserver && this.resizeObserver.observe(xw.dom), xw
        }
        destroy() {
          var ww, dw, xw;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let sw of this.manager.tooltipViews) sw.dom.remove(), null === (ww = sw.destroy) || void 0 === ww || ww.call(sw);
          this.parent && this.container.remove(), null === (dw = this.resizeObserver) || void 0 === dw || dw.disconnect(), null === (xw = this.intersectionObserver) || void 0 === xw || xw.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let ww = 1,
            dw = 1,
            xw = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: ww
            } = this.manager.tooltipViews[0];
            if (yw.safari) {
              let dw = ww.getBoundingClientRect();
              xw = Math.abs(dw.top + 1e4) > 1 || Math.abs(dw.left) > 1
            } else xw = !!ww.offsetParent && ww.offsetParent != this.container.ownerDocument.body
          }
          if (xw || "absolute" == this.position)
            if (this.parent) {
              let xw = this.parent.getBoundingClientRect();
              xw.width && xw.height && (ww = xw.width / this.parent.offsetWidth, dw = xw.height / this.parent.offsetHeight)
            } else({
              scaleX: ww,
              scaleY: dw
            } = this.view.viewState);
          let sw = this.view.scrollDOM.getBoundingClientRect(),
            Kw = Cx(this.view);
          return {
            visible: {
              left: sw.left + Kw.left,
              top: sw.top + Kw.top,
              right: sw.right - Kw.right,
              bottom: sw.bottom - Kw.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((ww, dw) => {
              let xw = this.manager.tooltipViews[dw];
              return xw.getCoords ? xw.getCoords(ww.pos) : this.view.coordsAtPos(ww.pos)
            })),
            size: this.manager.tooltipViews.map((ww => {
              let {
                dom: dw
              } = ww;
              return dw.getBoundingClientRect()
            })),
            space: this.view.state.facet(ko).tooltipSpace(this.view),
            scaleX: ww,
            scaleY: dw,
            makeAbsolute: xw
          }
        }
        writeMeasure(ww) {
          var dw;
          if (ww.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let ww of this.manager.tooltipViews) ww.dom.style.position = "absolute"
          }
          let {
            visible: xw,
            space: sw,
            scaleX: Kw,
            scaleY: ow
          } = ww, vw = [];
          for (let Ow = 0; Ow < this.manager.tooltips.length; Ow++) {
            let Ww = this.manager.tooltips[Ow],
              Sw = this.manager.tooltipViews[Ow],
              {
                dom: Cw
              } = Sw,
              Hw = ww.pos[Ow],
              bw = ww.size[Ow];
            if (!Hw || !1 !== Ww.clip && (Hw.bottom <= Math.max(xw.top, sw.top) || Hw.top >= Math.min(xw.bottom, sw.bottom) || Hw.right < Math.max(xw.left, sw.left) - .1 || Hw.left > Math.min(xw.right, sw.right) + .1)) {
              Cw.style.top = qo;
              continue
            }
            let mw = Ww.arrow ? Sw.dom.querySelector(".cm-tooltip-arrow") : null,
              Dw = mw ? 7 : 0,
              Yw = bw.right - bw.left,
              tw = null !== (dw = Qo.get(Sw)) && void 0 !== dw ? dw : bw.bottom - bw.top,
              Mw = Sw.offset || Go,
              nw = this.view.textDirection == Cd.LTR,
              Vw = bw.width > sw.right - sw.left ? nw ? sw.left : sw.right - bw.width : nw ? Math.max(sw.left, Math.min(Hw.left - (mw ? 14 : 0) + Mw.x, sw.right - Yw)) : Math.min(Math.max(sw.left, Hw.left - Yw + (mw ? 14 : 0) - Mw.x), sw.right - Yw),
              Iw = this.above[Ow];
            !Ww.strictSide && (Iw ? Hw.top - tw - Dw - Mw.y < sw.top : Hw.bottom + tw + Dw + Mw.y > sw.bottom) && Iw == sw.bottom - Hw.bottom > Hw.top - sw.top && (Iw = this.above[Ow] = !Iw);
            let Nw = (Iw ? Hw.top - sw.top : sw.bottom - Hw.bottom) - Dw;
            if (Nw < tw && !1 !== Sw.resize) {
              if (Nw < this.view.defaultLineHeight) {
                Cw.style.top = qo;
                continue
              }
              Qo.set(Sw, tw), Cw.style.height = (tw = Nw) / ow + "px"
            } else Cw.style.height && (Cw.style.height = "");
            let Pw = Iw ? Hw.top - tw - Dw - Mw.y : Hw.bottom + Dw + Mw.y,
              yw = Vw + Yw;
            if (!0 !== Sw.overlap)
              for (let ww of vw) ww.left < yw && ww.right > Vw && ww.top < Pw + tw && ww.bottom > Pw && (Pw = Iw ? ww.top - tw - 2 - Dw : ww.bottom + Dw + 2);
            if ("absolute" == this.position ? (Cw.style.top = (Pw - ww.parent.top) / ow + "px", zo(Cw, (Vw - ww.parent.left) / Kw)) : (Cw.style.top = Pw / ow + "px", zo(Cw, Vw / Kw)), mw) {
              let ww = Hw.left + (nw ? Mw.x : -Mw.x) - (Vw + 14 - 7);
              mw.style.left = ww / Kw + "px"
            }!0 !== Sw.overlap && vw.push({
              left: Vw,
              top: Pw,
              right: yw,
              bottom: Pw + tw
            }), Cw.classList.toggle("cm-tooltip-above", Iw), Cw.classList.toggle("cm-tooltip-below", !Iw), Sw.positioned && Sw.positioned(ww.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let ww of this.manager.tooltipViews) ww.dom.style.top = qo
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function zo(ww, dw) {
      let xw = parseInt(ww.style.left, 10);
      (isNaN(xw) || Math.abs(dw - xw) > 1) && (ww.style.left = dw + "px")
    }
    const eo = iK.baseTheme({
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
      Go = {
        x: 0,
        y: 0
      },
      Fo = sw.m.define({
        enables: [Ro, eo]
      }),
      Zo = sw.m.define({
        combine: ww => ww.reduce(((ww, dw) => ww.concat(dw)), [])
      });
    class Xo {
      static create(ww) {
        return new Xo(ww)
      }
      constructor(ww) {
        this.view = ww, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new uo(ww, Zo, ((ww, dw) => this.createHostedView(ww, dw)), (ww => ww.dom.remove()))
      }
      createHostedView(ww, dw) {
        let xw = ww.create(this.view);
        return xw.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(xw.dom, dw ? dw.dom.nextSibling : this.dom.firstChild), this.mounted && xw.mount && xw.mount(this.view), xw
      }
      mount(ww) {
        for (let dw of this.manager.tooltipViews) dw.mount && dw.mount(ww);
        this.mounted = !0
      }
      positioned(ww) {
        for (let dw of this.manager.tooltipViews) dw.positioned && dw.positioned(ww)
      }
      update(ww) {
        this.manager.update(ww)
      }
      destroy() {
        var ww;
        for (let dw of this.manager.tooltipViews) null === (ww = dw.destroy) || void 0 === ww || ww.call(dw)
      }
      passProp(ww) {
        let dw;
        for (let xw of this.manager.tooltipViews) {
          let sw = xw[ww];
          if (void 0 !== sw)
            if (void 0 === dw) dw = sw;
            else if (dw !== sw) return
        }
        return dw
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
    const Bo = Fo.compute([Zo], (ww => {
      let dw = ww.facet(Zo);
      return 0 === dw.length ? null : {
        pos: Math.min(...dw.map((ww => ww.pos))),
        end: Math.max(...dw.map((ww => {
          var dw;
          return null !== (dw = ww.end) && void 0 !== dw ? dw : ww.pos
        }))),
        create: Xo.create,
        above: dw[0].above,
        arrow: dw.some((ww => ww.arrow))
      }
    }));
    class Lo {
      constructor(ww, dw, xw, sw, Kw) {
        this.view = ww, this.source = dw, this.field = xw, this.setHover = sw, this.hoverTime = Kw, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: ww.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), ww.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), ww.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let ww = Date.now() - this.lastMove.time;
        ww < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - ww) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: ww,
          lastMove: dw
        } = this, xw = ww.docView.tile.nearest(dw.target);
        if (!xw) return;
        let sw, Kw = 1;
        if (xw.isWidget()) sw = xw.posAtStart;
        else {
          if (sw = ww.posAtCoords(dw), null == sw) return;
          let xw = ww.coordsAtPos(sw);
          if (!xw || dw.y < xw.top || dw.y > xw.bottom || dw.x < xw.left - ww.defaultCharacterWidth || dw.x > xw.right + ww.defaultCharacterWidth) return;
          let ow = ww.bidiSpans(ww.state.doc.lineAt(sw)).find((ww => ww.from <= sw && ww.to >= sw)),
            vw = ow && ow.dir == Cd.RTL ? -1 : 1;
          Kw = dw.x < xw.left ? -vw : vw
        }
        let ow = this.source(ww, sw, Kw);
        if (null === ow || void 0 === ow ? void 0 : ow.then) {
          let dw = this.pending = {
            pos: sw
          };
          ow.then((xw => {
            this.pending == dw && (this.pending = null, !xw || Array.isArray(xw) && !xw.length || ww.dispatch({
              effects: this.setHover.of(Array.isArray(xw) ? xw : [xw])
            }))
          }), (dw => Zd(ww.state, dw, "hover tooltip")))
        } else !ow || Array.isArray(ow) && !ow.length || ww.dispatch({
          effects: this.setHover.of(Array.isArray(ow) ? ow : [ow])
        })
      }
      get tooltip() {
        let ww = this.view.plugin(Ro),
          dw = ww ? ww.manager.tooltips.findIndex((ww => ww.create == Xo.create)) : -1;
        return dw > -1 ? ww.manager.tooltipViews[dw] : null
      }
      mousemove(ww) {
        var dw, xw;
        this.lastMove = {
          x: ww.clientX,
          y: ww.clientY,
          target: ww.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: sw,
          tooltip: Kw
        } = this;
        if (sw.length && Kw && ! function(ww, dw) {
            let xw, {
              left: sw,
              right: Kw,
              top: ow,
              bottom: vw
            } = ww.getBoundingClientRect();
            if (xw = ww.querySelector(".cm-tooltip-arrow")) {
              let ww = xw.getBoundingClientRect();
              ow = Math.min(ww.top, ow), vw = Math.max(ww.bottom, vw)
            }
            return dw.clientX >= sw - go && dw.clientX <= Kw + go && dw.clientY >= ow - go && dw.clientY <= vw + go
          }(Kw.dom, ww) || this.pending) {
          let {
            pos: Kw
          } = sw[0] || this.pending, ow = null !== (xw = null === (dw = sw[0]) || void 0 === dw ? void 0 : dw.end) && void 0 !== xw ? xw : Kw;
          (Kw == ow ? this.view.posAtCoords(this.lastMove) == Kw : function(ww, dw, xw, sw, Kw) {
            let ow = ww.scrollDOM.getBoundingClientRect(),
              vw = ww.documentTop + ww.documentPadding.top + ww.contentHeight;
            if (ow.left > sw || ow.right < sw || ow.top > Kw || Math.min(ow.bottom, vw) < Kw) return !1;
            let Ow = ww.posAtCoords({
              x: sw,
              y: Kw
            }, !1);
            return Ow >= dw && Ow <= xw
          }(this.view, Kw, ow, ww.clientX, ww.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(ww) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: dw
        } = this;
        if (dw.length) {
          let {
            tooltip: dw
          } = this;
          dw && dw.dom.contains(ww.relatedTarget) ? this.watchTooltipLeave(dw.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(ww) {
        let dw = xw => {
          ww.removeEventListener("mouseleave", dw), this.active.length && !this.view.dom.contains(xw.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        ww.addEventListener("mouseleave", dw)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const go = 4;

    function wv(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        xw = sw.B.define(),
        Kw = sw.F.define({
          create: () => [],
          update(ww, Kw) {
            if (ww.length && (dw.hideOnChange && (Kw.docChanged || Kw.selection) ? ww = [] : dw.hideOn && (ww = ww.filter((ww => !dw.hideOn(Kw, ww)))), Kw.docChanged)) {
              let dw = [];
              for (let xw of ww) {
                let ww = Kw.changes.mapPos(xw.pos, -1, sw.p.TrackDel);
                if (null != ww) {
                  let sw = Object.assign(Object.create(null), xw);
                  sw.pos = ww, null != sw.end && (sw.end = Kw.changes.mapPos(sw.end)), dw.push(sw)
                }
              }
              ww = dw
            }
            for (let dw of Kw.effects) dw.is(xw) && (ww = dw.value), dw.is(xv) && (ww = []);
            return ww
          },
          provide: ww => Zo.from(ww)
        });
      return {
        active: Kw,
        extension: [Kw, gd.define((sw => new Lo(sw, ww, Kw, xw, dw.hoverTime || 300))), Bo]
      }
    }

    function dv(ww, dw) {
      let xw = ww.plugin(Ro);
      if (!xw) return null;
      let sw = xw.manager.tooltips.indexOf(dw);
      return sw < 0 ? null : xw.manager.tooltipViews[sw]
    }
    const xv = sw.B.define();
    const sv = sw.m.define({
      combine(ww) {
        let dw, xw;
        for (let sw of ww) dw = dw || sw.topContainer, xw = xw || sw.bottomContainer;
        return {
          topContainer: dw,
          bottomContainer: xw
        }
      }
    });

    function Kv(ww, dw) {
      let xw = ww.plugin(ov),
        sw = xw ? xw.specs.indexOf(dw) : -1;
      return sw > -1 ? xw.panels[sw] : null
    }
    const ov = gd.fromClass(class {
      constructor(ww) {
        this.input = ww.state.facet(Wv), this.specs = this.input.filter((ww => ww)), this.panels = this.specs.map((dw => dw(ww)));
        let dw = ww.state.facet(sv);
        this.top = new vv(ww, !0, dw.topContainer), this.bottom = new vv(ww, !1, dw.bottomContainer), this.top.sync(this.panels.filter((ww => ww.top))), this.bottom.sync(this.panels.filter((ww => !ww.top)));
        for (let xw of this.panels) xw.dom.classList.add("cm-panel"), xw.mount && xw.mount()
      }
      update(ww) {
        let dw = ww.state.facet(sv);
        this.top.container != dw.topContainer && (this.top.sync([]), this.top = new vv(ww.view, !0, dw.topContainer)), this.bottom.container != dw.bottomContainer && (this.bottom.sync([]), this.bottom = new vv(ww.view, !1, dw.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let xw = ww.state.facet(Wv);
        if (xw != this.input) {
          let dw = xw.filter((ww => ww)),
            sw = [],
            Kw = [],
            ow = [],
            vw = [];
          for (let xw of dw) {
            let dw, Ow = this.specs.indexOf(xw);
            Ow < 0 ? (dw = xw(ww.view), vw.push(dw)) : (dw = this.panels[Ow], dw.update && dw.update(ww)), sw.push(dw), (dw.top ? Kw : ow).push(dw)
          }
          this.specs = dw, this.panels = sw, this.top.sync(Kw), this.bottom.sync(ow);
          for (let ww of vw) ww.dom.classList.add("cm-panel"), ww.mount && ww.mount()
        } else
          for (let sw of this.panels) sw.update && sw.update(ww)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: ww => iK.scrollMargins.of((dw => {
        let xw = dw.plugin(ww);
        return xw && {
          top: xw.top.scrollMargin(),
          bottom: xw.bottom.scrollMargin()
        }
      }))
    });
    class vv {
      constructor(ww, dw, xw) {
        this.view = ww, this.top = dw, this.container = xw, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(ww) {
        for (let dw of this.panels) dw.destroy && ww.indexOf(dw) < 0 && dw.destroy();
        this.panels = ww, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let ww = this.container || this.view.dom;
          ww.insertBefore(this.dom, this.top ? ww.firstChild : null)
        }
        let ww = this.dom.firstChild;
        for (let dw of this.panels)
          if (dw.dom.parentNode == this.dom) {
            for (; ww != dw.dom;) ww = Ov(ww);
            ww = ww.nextSibling
          } else this.dom.insertBefore(dw.dom, ww);
        for (; ww;) ww = Ov(ww)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let ww of this.classes.split(" ")) ww && this.container.classList.remove(ww);
          for (let ww of (this.classes = this.view.themeClasses).split(" ")) ww && this.container.classList.add(ww)
        }
      }
    }

    function Ov(ww) {
      let dw = ww.nextSibling;
      return ww.remove(), dw
    }
    const Wv = sw.m.define({
      enables: ov
    });

    function Sv(ww, dw) {
      let xw, Kw = new Promise((ww => xw = ww)),
        ow = ww => function(ww, dw, xw) {
          let sw = dw.content ? dw.content(ww, (() => vw(null))) : null;
          if (!sw) {
            if (sw = (0, Hw.d)("form"), dw.input) {
              let ww = (0, Hw.d)("input", dw.input);
              /^(text|password|number|email|tel|url)$/.test(ww.type) && ww.classList.add("cm-textfield"), ww.name || (ww.name = "input"), sw.appendChild((0, Hw.d)("label", (dw.label || "") + ": ", ww))
            } else sw.appendChild(document.createTextNode(dw.label || ""));
            sw.appendChild(document.createTextNode(" ")), sw.appendChild((0, Hw.d)("button", {
              class: "cm-button",
              type: "submit"
            }, dw.submitLabel || "OK"))
          }
          let Kw = "FORM" == sw.nodeName ? [sw] : sw.querySelectorAll("form");
          for (let Ow = 0; Ow < Kw.length; Ow++) {
            let ww = Kw[Ow];
            ww.addEventListener("keydown", (dw => {
              27 == dw.keyCode ? (dw.preventDefault(), vw(null)) : 13 == dw.keyCode && (dw.preventDefault(), vw(ww))
            })), ww.addEventListener("submit", (dw => {
              dw.preventDefault(), vw(ww)
            }))
          }
          let ow = (0, Hw.d)("div", sw, (0, Hw.d)("button", {
            onclick: () => vw(null),
            "aria-label": ww.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          dw.class && (ow.className = dw.class);

          function vw(dw) {
            ow.contains(ow.ownerDocument.activeElement) && ww.focus(), xw(dw)
          }
          return ow.classList.add("cm-dialog"), {
            dom: ow,
            top: dw.top,
            mount: () => {
              if (dw.focus) {
                let ww;
                ww = "string" == typeof dw.focus ? sw.querySelector(dw.focus) : sw.querySelector("input") || sw.querySelector("button"), ww && "select" in ww ? ww.select() : ww && "focus" in ww && ww.focus()
              }
            }
          }
        }(ww, dw, xw);
      ww.state.field(Cv, !1) ? ww.dispatch({
        effects: Hv.of(ow)
      }) : ww.dispatch({
        effects: sw.B.appendConfig.of(Cv.init((() => [ow])))
      });
      let vw = bv.of(ow);
      return {
        close: vw,
        result: Kw.then((dw => ((ww.win.queueMicrotask || (dw => ww.win.setTimeout(dw, 10)))((() => {
          ww.state.field(Cv).indexOf(ow) > -1 && ww.dispatch({
            effects: vw
          })
        })), dw)))
      }
    }
    const Cv = sw.F.define({
        create: () => [],
        update(ww, dw) {
          for (let xw of dw.effects) xw.is(Hv) ? ww = [xw.value].concat(ww) : xw.is(bv) && (ww = ww.filter((ww => ww != xw.value)));
          return ww
        },
        provide: ww => Wv.computeN([ww], (dw => dw.field(ww)))
      }),
      Hv = sw.B.define(),
      bv = sw.B.define();
    class mv extends sw.z {
      compare(ww) {
        return this == ww || this.constructor == ww.constructor && this.eq(ww)
      }
      eq(ww) {
        return !1
      }
      destroy(ww) {}
    }
    mv.prototype.elementClass = "", mv.prototype.toDOM = void 0, mv.prototype.mapMode = sw.p.TrackBefore, mv.prototype.startSide = mv.prototype.endSide = -1, mv.prototype.point = !0;
    const Dv = sw.m.define(),
      Yv = sw.m.define(),
      tv = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => sw.x.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      cv = sw.m.define();

    function Mv(ww) {
      return [Vv(), cv.of({
        ...tv,
        ...ww
      })]
    }
    const nv = sw.m.define({
      combine: ww => ww.some((ww => ww))
    });

    function Vv(ww) {
      let dw = [Iv];
      return ww && !1 === ww.fixed && dw.push(nv.of(!0)), dw
    }
    const Iv = gd.fromClass(class {
      constructor(ww) {
        this.view = ww, this.domAfter = null, this.prevViewport = ww.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = ww.state.facet(cv).map((dw => new Ev(ww, dw))), this.fixed = !ww.state.facet(nv);
        for (let dw of this.gutters) "after" == dw.config.side ? this.getDOMAfter().appendChild(dw.dom) : this.dom.appendChild(dw.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), ww.scrollDOM.insertBefore(this.dom, ww.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(ww) {
        if (this.updateGutters(ww)) {
          let dw = this.prevViewport,
            xw = ww.view.viewport,
            sw = Math.min(dw.to, xw.to) - Math.max(dw.from, xw.from);
          this.syncGutters(sw < .8 * (xw.to - xw.from))
        }
        if (ww.geometryChanged) {
          let ww = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = ww, this.domAfter && (this.domAfter.style.minHeight = ww)
        }
        this.view.state.facet(nv) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = ww.view.viewport
      }
      syncGutters(ww) {
        let dw = this.dom.nextSibling;
        ww && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let xw = sw.x.iter(this.view.state.facet(Dv), this.view.viewport.from),
          Kw = [],
          ow = this.gutters.map((ww => new yv(ww, this.view.viewport, -this.view.documentPadding.top)));
        for (let sw of this.view.viewportLineBlocks)
          if (Kw.length && (Kw = []), Array.isArray(sw.type)) {
            let ww = !0;
            for (let dw of sw.type)
              if (dw.type == iw.Text && ww) {
                Pv(xw, Kw, dw.from);
                for (let ww of ow) ww.line(this.view, dw, Kw);
                ww = !1
              } else if (dw.widget)
              for (let ww of ow) ww.widget(this.view, dw)
          } else if (sw.type == iw.Text) {
          Pv(xw, Kw, sw.from);
          for (let ww of ow) ww.line(this.view, sw, Kw)
        } else if (sw.widget)
          for (let ww of ow) ww.widget(this.view, sw);
        for (let sw of ow) sw.finish();
        ww && (this.view.scrollDOM.insertBefore(this.dom, dw), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(ww) {
        let dw = ww.startState.facet(cv),
          xw = ww.state.facet(cv),
          Kw = ww.docChanged || ww.heightChanged || ww.viewportChanged || !sw.x.eq(ww.startState.facet(Dv), ww.state.facet(Dv), ww.view.viewport.from, ww.view.viewport.to);
        if (dw == xw)
          for (let sw of this.gutters) sw.update(ww) && (Kw = !0);
        else {
          Kw = !0;
          let sw = [];
          for (let Kw of xw) {
            let xw = dw.indexOf(Kw);
            xw < 0 ? sw.push(new Ev(this.view, Kw)) : (this.gutters[xw].update(ww), sw.push(this.gutters[xw]))
          }
          for (let ww of this.gutters) ww.dom.remove(), sw.indexOf(ww) < 0 && ww.destroy();
          for (let ww of sw) "after" == ww.config.side ? this.getDOMAfter().appendChild(ww.dom) : this.dom.appendChild(ww.dom);
          this.gutters = sw
        }
        return Kw
      }
      destroy() {
        for (let ww of this.gutters) ww.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: ww => iK.scrollMargins.of((dw => {
        let xw = dw.plugin(ww);
        if (!xw || 0 == xw.gutters.length || !xw.fixed) return null;
        let sw = xw.dom.offsetWidth * dw.scaleX,
          Kw = xw.domAfter ? xw.domAfter.offsetWidth * dw.scaleX : 0;
        return dw.textDirection == Cd.LTR ? {
          left: sw,
          right: Kw
        } : {
          right: sw,
          left: Kw
        }
      }))
    });

    function Nv(ww) {
      return Array.isArray(ww) ? ww : [ww]
    }

    function Pv(ww, dw, xw) {
      for (; ww.value && ww.from <= xw;) ww.from == xw && dw.push(ww.value), ww.next()
    }
    class yv {
      constructor(ww, dw, xw) {
        this.gutter = ww, this.height = xw, this.i = 0, this.cursor = sw.x.iter(ww.markers, dw.from)
      }
      addElement(ww, dw, xw) {
        let {
          gutter: sw
        } = this, Kw = (dw.top - this.height) / ww.scaleY, ow = dw.height / ww.scaleY;
        if (this.i == sw.elements.length) {
          let dw = new fv(ww, ow, Kw, xw);
          sw.elements.push(dw), sw.dom.appendChild(dw.dom)
        } else sw.elements[this.i].update(ww, ow, Kw, xw);
        this.height = dw.bottom, this.i++
      }
      line(ww, dw, xw) {
        let sw = [];
        Pv(this.cursor, sw, dw.from), xw.length && (sw = sw.concat(xw));
        let Kw = this.gutter.config.lineMarker(ww, dw, sw);
        Kw && sw.unshift(Kw);
        let ow = this.gutter;
        (0 != sw.length || ow.config.renderEmptyElements) && this.addElement(ww, dw, sw)
      }
      widget(ww, dw) {
        let xw = this.gutter.config.widgetMarker(ww, dw.widget, dw),
          sw = xw ? [xw] : null;
        for (let Kw of ww.state.facet(Yv)) {
          let xw = Kw(ww, dw.widget, dw);
          xw && (sw || (sw = [])).push(xw)
        }
        sw && this.addElement(ww, dw, sw)
      }
      finish() {
        let ww = this.gutter;
        for (; ww.elements.length > this.i;) {
          let dw = ww.elements.pop();
          ww.dom.removeChild(dw.dom), dw.destroy()
        }
      }
    }
    class Ev {
      constructor(ww, dw) {
        this.view = ww, this.config = dw, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let xw in dw.domEventHandlers) this.dom.addEventListener(xw, (sw => {
          let Kw, ow = sw.target;
          if (ow != this.dom && this.dom.contains(ow)) {
            for (; ow.parentNode != this.dom;) ow = ow.parentNode;
            let ww = ow.getBoundingClientRect();
            Kw = (ww.top + ww.bottom) / 2
          } else Kw = sw.clientY;
          let vw = ww.lineBlockAtHeight(Kw - ww.documentTop);
          dw.domEventHandlers[xw](ww, vw, sw) && sw.preventDefault()
        }));
        this.markers = Nv(dw.markers(ww)), dw.initialSpacer && (this.spacer = new fv(ww, 0, 0, [dw.initialSpacer(ww)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(ww) {
        let dw = this.markers;
        if (this.markers = Nv(this.config.markers(ww.view)), this.spacer && this.config.updateSpacer) {
          let dw = this.config.updateSpacer(this.spacer.markers[0], ww);
          dw != this.spacer.markers[0] && this.spacer.update(ww.view, 0, 0, [dw])
        }
        let xw = ww.view.viewport;
        return !sw.x.eq(this.markers, dw, xw.from, xw.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(ww)
      }
      destroy() {
        for (let ww of this.elements) ww.destroy()
      }
    }
    class fv {
      constructor(ww, dw, xw, sw) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(ww, dw, xw, sw)
      }
      update(ww, dw, xw, sw) {
        this.height != dw && (this.height = dw, this.dom.style.height = dw + "px"), this.above != xw && (this.dom.style.marginTop = (this.above = xw) ? xw + "px" : ""),
          function(ww, dw) {
            if (ww.length != dw.length) return !1;
            for (let xw = 0; xw < ww.length; xw++)
              if (!ww[xw].compare(dw[xw])) return !1;
            return !0
          }(this.markers, sw) || this.setMarkers(ww, sw)
      }
      setMarkers(ww, dw) {
        let xw = "cm-gutterElement",
          sw = this.dom.firstChild;
        for (let Kw = 0, ow = 0;;) {
          let vw = ow,
            Ow = Kw < dw.length ? dw[Kw++] : null,
            Ww = !1;
          if (Ow) {
            let ww = Ow.elementClass;
            ww && (xw += " " + ww);
            for (let dw = ow; dw < this.markers.length; dw++)
              if (this.markers[dw].compare(Ow)) {
                vw = dw, Ww = !0;
                break
              }
          } else vw = this.markers.length;
          for (; ow < vw;) {
            let ww = this.markers[ow++];
            if (ww.toDOM) {
              ww.destroy(sw);
              let dw = sw.nextSibling;
              sw.remove(), sw = dw
            }
          }
          if (!Ow) break;
          Ow.toDOM && (Ww ? sw = sw.nextSibling : this.dom.insertBefore(Ow.toDOM(ww), sw)), Ww && ow++
        }
        this.dom.className = xw, this.markers = dw
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const Jv = sw.m.define(),
      pv = sw.m.define(),
      Tv = sw.m.define({
        combine: ww => (0, sw.Q)(ww, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(ww, dw) {
            let xw = Object.assign({}, ww);
            for (let sw in dw) {
              let ww = xw[sw],
                Kw = dw[sw];
              xw[sw] = ww ? (dw, xw, sw) => ww(dw, xw, sw) || Kw(dw, xw, sw) : Kw
            }
            return xw
          }
        })
      });
    class Uv extends mv {
      constructor(ww) {
        super(), this.number = ww
      }
      eq(ww) {
        return this.number == ww.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function iv(ww, dw) {
      return ww.state.facet(Tv).formatNumber(dw, ww.state)
    }
    const av = cv.compute([Tv], (ww => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: ww => ww.state.facet(Jv),
      lineMarker: (ww, dw, xw) => xw.some((ww => ww.toDOM)) ? null : new Uv(iv(ww, ww.state.doc.lineAt(dw.from).number)),
      widgetMarker: (ww, dw, xw) => {
        for (let sw of ww.state.facet(pv)) {
          let Kw = sw(ww, dw, xw);
          if (Kw) return Kw
        }
        return null
      },
      lineMarkerChange: ww => ww.startState.facet(Tv) != ww.state.facet(Tv),
      initialSpacer: ww => new Uv(iv(ww, jv(ww.state.doc.lines))),
      updateSpacer(ww, dw) {
        let xw = iv(dw.view, jv(dw.view.state.doc.lines));
        return xw == ww.number ? ww : new Uv(xw)
      },
      domEventHandlers: ww.facet(Tv).domEventHandlers,
      side: "before"
    })));

    function Av() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Tv.of(ww), Vv(), av]
    }

    function jv(ww) {
      let dw = 9;
      for (; dw < ww;) dw = 10 * dw + 9;
      return dw
    }
    const hv = new class extends mv {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      qv = Dv.compute(["selection"], (ww => {
        let dw = [],
          xw = -1;
        for (let sw of ww.selection.Fb) {
          let Kw = ww.doc.lineAt(sw.head).from;
          Kw > xw && (xw = Kw, dw.push(hv.range(Kw)))
        }
        return sw.x.of(dw)
      }));

    function uv() {
      return qv
    }
  },
  55157: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw,
      d: () => mw,
      g: () => vw,
      j: () => Cw,
      l: () => Sw,
      n: () => Aw,
      o: () => hw,
      p: () => jw,
      r: () => Dw
    });
    const sw = 1024;
    let Kw = 0;
    class ow {
      constructor(ww, dw) {
        this.from = ww, this.to = dw
      }
    }
    class vw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = Kw++, this.perNode = !!ww.perNode, this.deserialize = ww.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = ww.combine || null
      }
      add(ww) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof ww && (ww = Sw.match(ww)), dw => {
          let xw = ww(dw);
          return void 0 === xw ? null : [this, xw]
        }
      }
    }
    vw.closedBy = new vw({
      deserialize: ww => ww.split(" ")
    }), vw.openedBy = new vw({
      deserialize: ww => ww.split(" ")
    }), vw.group = new vw({
      deserialize: ww => ww.split(" ")
    }), vw.isolate = new vw({
      deserialize: ww => {
        if (ww && "rtl" != ww && "ltr" != ww && "auto" != ww) throw new RangeError("Invalid value for isolate: " + ww);
        return ww || "auto"
      }
    }), vw.contextHash = new vw({
      perNode: !0
    }), vw.lookAhead = new vw({
      perNode: !0
    }), vw.mounted = new vw({
      perNode: !0
    });
    class Ow {
      constructor(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = ww, this.overlay = dw, this.parser = xw, this.bracketed = sw
      }
      static get(ww) {
        return ww && ww.props && ww.props[vw.mounted.id]
      }
    }
    const Ww = Object.create(null);
    class Sw {
      constructor(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = ww, this.props = dw, this.id = xw, this.flags = sw
      }
      static define(ww) {
        let dw = ww.props && ww.props.length ? Object.create(null) : Ww,
          xw = (ww.top ? 1 : 0) | (ww.skipped ? 2 : 0) | (ww.error ? 4 : 0) | (null == ww.name ? 8 : 0),
          sw = new Sw(ww.name || "", dw, ww.id, xw);
        if (ww.props)
          for (let Kw of ww.props)
            if (Array.isArray(Kw) || (Kw = Kw(sw)), Kw) {
              if (Kw[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              dw[Kw[0].id] = Kw[1]
            } return sw
      }
      prop(ww) {
        return this.props[ww.id]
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
      is(ww) {
        if ("string" == typeof ww) {
          if (this.name == ww) return !0;
          let dw = this.prop(vw.group);
          return !!dw && dw.indexOf(ww) > -1
        }
        return this.id == ww
      }
      static match(ww) {
        let dw = Object.create(null);
        for (let xw in ww)
          for (let sw of xw.split(" ")) dw[sw] = ww[xw];
        return ww => {
          for (let xw = ww.prop(vw.group), sw = -1; sw < (xw ? xw.length : 0); sw++) {
            let Kw = dw[sw < 0 ? ww.name : xw[sw]];
            if (Kw) return Kw
          }
        }
      }
    }
    Sw.none = new Sw("", Object.create(null), 0, 8);
    class Cw {
      constructor(ww) {
        this.types = ww;
        for (let dw = 0; dw < ww.length; dw++)
          if (ww[dw].id != dw) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let ww = [];
        for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        for (let Kw of this.types) {
          let dw = null;
          for (let ww of xw) {
            let xw = ww(Kw);
            if (xw) {
              dw || (dw = Object.assign({}, Kw.props));
              let ww = xw[1],
                sw = xw[0];
              sw.combine && sw.id in dw && (ww = sw.combine(dw[sw.id], ww)), dw[sw.id] = ww
            }
          }
          ww.push(dw ? new Sw(Kw.name, dw, Kw.id, Kw.flags) : Kw)
        }
        return new Cw(ww)
      }
    }
    const Hw = new WeakMap,
      bw = new WeakMap;
    var mw;
    ! function(ww) {
      ww[ww.ExcludeBuffers = 1] = "ExcludeBuffers", ww[ww.IncludeAnonymous = 2] = "IncludeAnonymous", ww[ww.IgnoreMounts = 4] = "IgnoreMounts", ww[ww.IgnoreOverlays = 8] = "IgnoreOverlays", ww[ww.EnterBracketed = 16] = "EnterBracketed"
    }(mw || (mw = {}));
    class Dw {
      constructor(ww, dw, xw, sw, Kw) {
        if (this.type = ww, this.children = dw, this.positions = xw, this.length = sw, this.props = null, Kw && Kw.length) {
          this.props = Object.create(null);
          for (let [ww, dw] of Kw) this.props["number" == typeof ww ? ww : ww.id] = dw
        }
      }
      toString() {
        let ww = Ow.get(this);
        if (ww && !ww.overlay) return ww.tree.toString();
        let dw = "";
        for (let xw of this.children) {
          let ww = xw.toString();
          ww && (dw && (dw += ","), dw += ww)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (dw.length ? "(" + dw + ")" : "") : dw
      }
      cursor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new pw(this.topNode, ww)
      }
      cursorAt(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xw = Hw.get(this) || this.topNode,
          sw = new pw(xw);
        return sw.moveTo(ww, dw), Hw.set(this, sw._tree), sw
      }
      get topNode() {
        return new Iw(this, 0, 0, null)
      }
      resolve(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xw = nw(Hw.get(this) || this.topNode, ww, dw, !1);
        return Hw.set(this, xw), xw
      }
      resolveInner(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xw = nw(bw.get(this) || this.topNode, ww, dw, !0);
        return bw.set(this, xw), xw
      }
      resolveStack(ww) {
        return function(ww, dw, xw) {
          let sw = ww.resolveInner(dw, xw),
            Kw = null;
          for (let ow = sw instanceof Iw ? sw : sw.context.parent; ow; ow = ow.parent)
            if (ow.index < 0) {
              let ww = ow.parent;
              (Kw || (Kw = [sw])).push(ww.resolve(dw, xw)), ow = ww
            } else {
              let ww = Ow.get(ow.tree);
              if (ww && ww.overlay && ww.overlay[0].from <= dw && ww.overlay[ww.overlay.length - 1].to >= dw) {
                let vw = new Iw(ww.tree, ww.overlay[0].from + ow.from, -1, ow);
                (Kw || (Kw = [sw])).push(nw(vw, dw, xw, !1))
              }
            } return Kw ? fw(Kw) : sw
        }(this, ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(ww) {
        let {
          enter: dw,
          leave: xw,
          from: sw = 0,
          to: Kw = this.length
        } = ww, ow = ww.mode || 0, vw = (ow & mw.IncludeAnonymous) > 0;
        for (let Ow = this.cursor(ow | mw.IncludeAnonymous);;) {
          let ww = !1;
          if (Ow.from <= Kw && Ow.to >= sw && (!vw && Ow.type.isAnonymous || !1 !== dw(Ow))) {
            if (Ow.firstChild()) continue;
            ww = !0
          }
          for (; ww && xw && (vw || !Ow.type.isAnonymous) && xw(Ow), !Ow.nextSibling();) {
            if (!Ow.parent()) return;
            ww = !0
          }
        }
      }
      prop(ww) {
        return ww.perNode ? this.props ? this.props[ww.id] : void 0 : this.type.prop(ww)
      }
      get propValues() {
        let ww = [];
        if (this.props)
          for (let dw in this.props) ww.push([+dw, this.props[dw]]);
        return ww
      }
      balance() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : aw(Sw.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((ww, dw, xw) => new Dw(this.type, ww, dw, xw, this.propValues)), ww.makeTree || ((ww, dw, xw) => new Dw(Sw.none, ww, dw, xw)))
      }
      static build(ww) {
        return function(ww) {
          var dw;
          let {
            buffer: xw,
            nodeSet: Kw,
            maxBufferLength: ow = sw,
            reused: Ow = [],
            minRepeatType: Ww = Kw.types.length
          } = ww, Sw = Array.isArray(xw) ? new Yw(xw, xw.length) : xw, Cw = Kw.types, Hw = 0, bw = 0;

          function mw(ww, dw, xw, sw, vw, Dw) {
            let {
              id: Yw,
              start: yw,
              end: Ew,
              size: fw
            } = Sw, Jw = bw, pw = Hw;
            if (fw < 0) {
              if (Sw.next(), -1 == fw) {
                let dw = Ow[Yw];
                return xw.push(dw), void sw.push(yw - ww)
              }
              if (-3 == fw) return void(Hw = Yw);
              if (-4 == fw) return void(bw = Yw);
              throw new RangeError(`Unrecognized record size: ${fw}`)
            }
            let Tw, Uw, iw = Cw[Yw],
              Aw = yw - ww;
            if (Ew - yw <= ow && (Uw = Nw(Sw.pos - dw, vw))) {
              let dw = new Uint16Array(Uw.size - Uw.skip),
                xw = Sw.pos - Uw.size,
                sw = dw.length;
              for (; Sw.pos > xw;) sw = Pw(Uw.start, dw, sw);
              Tw = new tw(dw, Ew - Uw.start, Kw), Aw = Uw.start - ww
            } else {
              let ww = Sw.pos - fw;
              Sw.next();
              let dw = [],
                xw = [],
                sw = Yw >= Ww ? Yw : -1,
                Kw = 0,
                vw = Ew;
              for (; Sw.pos > ww;) sw >= 0 && Sw.id == sw && Sw.size >= 0 ? (Sw.end <= vw - ow && (Vw(dw, xw, yw, Kw, Sw.end, vw, sw, Jw, pw), Kw = dw.length, vw = Sw.end), Sw.next()) : Dw > 2500 ? Mw(yw, ww, dw, xw) : mw(yw, ww, dw, xw, sw, Dw + 1);
              if (sw >= 0 && Kw > 0 && Kw < dw.length && Vw(dw, xw, yw, Kw, yw, vw, sw, Jw, pw), dw.reverse(), xw.reverse(), sw > -1 && Kw > 0) {
                let ww = nw(iw, pw);
                Tw = aw(iw, dw, xw, 0, dw.length, 0, Ew - yw, ww, ww)
              } else Tw = Iw(iw, dw, xw, Ew - yw, Jw - Ew, pw)
            }
            xw.push(Tw), sw.push(Aw)
          }

          function Mw(ww, dw, xw, sw) {
            let vw = [],
              Ow = 0,
              Ww = -1;
            for (; Sw.pos > dw;) {
              let {
                id: ww,
                start: dw,
                end: xw,
                size: sw
              } = Sw;
              if (sw > 4) Sw.next();
              else {
                if (Ww > -1 && dw < Ww) break;
                Ww < 0 && (Ww = xw - ow), vw.push(ww, dw, xw), Ow++, Sw.next()
              }
            }
            if (Ow) {
              let dw = new Uint16Array(4 * Ow),
                ow = vw[vw.length - 2];
              for (let ww = vw.length - 3, xw = 0; ww >= 0; ww -= 3) dw[xw++] = vw[ww], dw[xw++] = vw[ww + 1] - ow, dw[xw++] = vw[ww + 2] - ow, dw[xw++] = xw;
              xw.push(new tw(dw, vw[2] - ow, Kw)), sw.push(ow - ww)
            }
          }

          function nw(ww, dw) {
            return (xw, sw, Kw) => {
              let ow, Ow, Ww = 0,
                Sw = xw.length - 1;
              if (Sw >= 0 && (ow = xw[Sw]) instanceof Dw) {
                if (!Sw && ow.type == ww && ow.length == Kw) return ow;
                (Ow = ow.prop(vw.lookAhead)) && (Ww = sw[Sw] + ow.length + Ow)
              }
              return Iw(ww, xw, sw, Kw, Ww, dw)
            }
          }

          function Vw(ww, dw, xw, sw, ow, vw, Ow, Ww, Sw) {
            let Cw = [],
              Hw = [];
            for (; ww.length > sw;) Cw.push(ww.pop()), Hw.push(dw.pop() + xw - ow);
            ww.push(Iw(Kw.types[Ow], Cw, Hw, vw - ow, Ww - vw, Sw)), dw.push(ow - xw)
          }

          function Iw(ww, dw, xw, sw, Kw, ow, Ow) {
            if (ow) {
              let ww = [vw.contextHash, ow];
              Ow = Ow ? [ww].concat(Ow) : [ww]
            }
            if (Kw > 25) {
              let ww = [vw.lookAhead, Kw];
              Ow = Ow ? [ww].concat(Ow) : [ww]
            }
            return new Dw(ww, dw, xw, sw, Ow)
          }

          function Nw(ww, dw) {
            let xw = Sw.fork(),
              sw = 0,
              Kw = 0,
              vw = 0,
              Ow = xw.end - ow,
              Cw = {
                size: 0,
                start: 0,
                skip: 0
              };
            ww: for (let ow = xw.pos - ww; xw.pos > ow;) {
              let ww = xw.size;
              if (xw.id == dw && ww >= 0) {
                Cw.size = sw, Cw.start = Kw, Cw.skip = vw, vw += 4, sw += 4, xw.next();
                continue
              }
              let Sw = xw.pos - ww;
              if (ww < 0 || Sw < ow || xw.start < Ow) break;
              let Hw = xw.id >= Ww ? 4 : 0,
                bw = xw.start;
              for (xw.next(); xw.pos > Sw;) {
                if (xw.size < 0) {
                  if (-3 != xw.size && -4 != xw.size) break ww;
                  Hw += 4
                } else xw.id >= Ww && (Hw += 4);
                xw.next()
              }
              Kw = bw, sw += ww, vw += Hw
            }
            return (dw < 0 || sw == ww) && (Cw.size = sw, Cw.start = Kw, Cw.skip = vw), Cw.size > 4 ? Cw : void 0
          }

          function Pw(ww, dw, xw) {
            let {
              id: sw,
              start: Kw,
              end: ow,
              size: vw
            } = Sw;
            if (Sw.next(), vw >= 0 && sw < Ww) {
              let Ow = xw;
              if (vw > 4) {
                let sw = Sw.pos - (vw - 4);
                for (; Sw.pos > sw;) xw = Pw(ww, dw, xw)
              }
              dw[--xw] = Ow, dw[--xw] = ow - ww, dw[--xw] = Kw - ww, dw[--xw] = sw
            } else - 3 == vw ? Hw = sw : -4 == vw && (bw = sw);
            return xw
          }
          let yw = [],
            Ew = [];
          for (; Sw.pos > 0;) mw(ww.start || 0, ww.bufferStart || 0, yw, Ew, -1, 0);
          let fw = null !== (dw = ww.length) && void 0 !== dw ? dw : yw.length ? Ew[0] + yw[0].length : 0;
          return new Dw(Cw[ww.topID], yw.reverse(), Ew.reverse(), fw)
        }(ww)
      }
    }
    Dw.empty = new Dw(Sw.none, [], [], 0);
    class Yw {
      constructor(ww, dw) {
        this.buffer = ww, this.index = dw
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
        return new Yw(this.buffer, this.index)
      }
    }
    class tw {
      constructor(ww, dw, xw) {
        this.buffer = ww, this.length = dw, this.set = xw
      }
      get type() {
        return Sw.none
      }
      toString() {
        let ww = [];
        for (let dw = 0; dw < this.buffer.length;) ww.push(this.childString(dw)), dw = this.buffer[dw + 3];
        return ww.join(",")
      }
      childString(ww) {
        let dw = this.buffer[ww],
          xw = this.buffer[ww + 3],
          sw = this.set.types[dw],
          Kw = sw.name;
        if (/\W/.test(Kw) && !sw.isError && (Kw = JSON.stringify(Kw)), xw == (ww += 4)) return Kw;
        let ow = [];
        for (; ww < xw;) ow.push(this.childString(ww)), ww = this.buffer[ww + 3];
        return Kw + "(" + ow.join(",") + ")"
      }
      findChild(ww, dw, xw, sw, Kw) {
        let {
          buffer: ow
        } = this, vw = -1;
        for (let Ow = ww; Ow != dw && !(Mw(Kw, sw, ow[Ow + 1], ow[Ow + 2]) && (vw = Ow, xw > 0)); Ow = ow[Ow + 3]);
        return vw
      }
      slice(ww, dw, xw) {
        let sw = this.buffer,
          Kw = new Uint16Array(dw - ww),
          ow = 0;
        for (let vw = ww, Ow = 0; vw < dw;) {
          Kw[Ow++] = sw[vw++], Kw[Ow++] = sw[vw++] - xw;
          let dw = Kw[Ow++] = sw[vw++] - xw;
          Kw[Ow++] = sw[vw++] - ww, ow = Math.max(ow, dw)
        }
        return new tw(Kw, ow, this.set)
      }
    }

    function Mw(ww, dw, xw, sw) {
      switch (ww) {
        case -2:
          return xw < dw;
        case -1:
          return sw >= dw && xw < dw;
        case 0:
          return xw < dw && sw > dw;
        case 1:
          return xw <= dw && sw > dw;
        case 2:
          return sw > dw;
        case 4:
          return !0
      }
    }

    function nw(ww, dw, xw, sw) {
      for (var Kw; ww.from == ww.to || (xw < 1 ? ww.from >= dw : ww.from > dw) || (xw > -1 ? ww.to <= dw : ww.to < dw);) {
        let dw = !sw && ww instanceof Iw && ww.index < 0 ? null : ww.parent;
        if (!dw) return ww;
        ww = dw
      }
      let ow = sw ? 0 : mw.IgnoreOverlays;
      if (sw)
        for (let vw = ww, Ow = vw.parent; Ow; vw = Ow, Ow = vw.parent) vw instanceof Iw && vw.index < 0 && (null === (Kw = Ow.enter(dw, xw, ow)) || void 0 === Kw ? void 0 : Kw.from) != vw.from && (ww = Ow);
      for (;;) {
        let sw = ww.enter(dw, xw, ow);
        if (!sw) return ww;
        ww = sw
      }
    }
    class Vw {
      cursor() {
        return new pw(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(ww) {
        let dw = Nw(this, ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return dw.length ? dw[0] : null
      }
      getChildren(ww) {
        return Nw(this, ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(ww) {
        return nw(this, ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(ww) {
        return nw(this, ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(ww) {
        return Pw(this.parent, ww)
      }
      enterUnfinishedNodesBefore(ww) {
        let dw = this.childBefore(ww),
          xw = this;
        for (; dw;) {
          let ww = dw.lastChild;
          if (!ww || ww.to != dw.to) break;
          ww.type.isError && ww.from == ww.to ? (xw = dw, dw = ww.prevSibling) : dw = ww
        }
        return xw
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class Iw extends Vw {
      constructor(ww, dw, xw, sw) {
        super(), this._tree = ww, this.from = dw, this.index = xw, this._parent = sw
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
      nextChild(ww, dw, xw, sw) {
        let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let ow = this;;) {
          for (let {
              children: vw,
              positions: Ww
            } = ow._tree, Sw = dw > 0 ? vw.length : -1; ww != Sw; ww += dw) {
            let Sw, Cw = vw[ww],
              Hw = Ww[ww] + ow.from;
            if (Kw & mw.EnterBracketed && Cw instanceof Dw && (Sw = Ow.get(Cw)) && !Sw.overlay && Sw.bracketed && xw >= Hw && xw <= Hw + Cw.length || Mw(sw, xw, Hw, Hw + Cw.length))
              if (Cw instanceof tw) {
                if (Kw & mw.ExcludeBuffers) continue;
                let vw = Cw.findChild(0, Cw.buffer.length, dw, xw - Hw, sw);
                if (vw > -1) return new Ew(new yw(ow, Cw, ww, Hw), null, vw)
              } else if (Kw & mw.IncludeAnonymous || !Cw.type.isAnonymous || Tw(Cw)) {
              let vw;
              if (!(Kw & mw.IgnoreMounts) && (vw = Ow.get(Cw)) && !vw.overlay) return new Iw(vw.tree, Hw, ww, ow);
              let Ww = new Iw(Cw, Hw, ww, ow);
              return Kw & mw.IncludeAnonymous || !Ww.type.isAnonymous ? Ww : Ww.nextChild(dw < 0 ? Cw.children.length - 1 : 0, dw, xw, sw, Kw)
            }
          }
          if (Kw & mw.IncludeAnonymous || !ow.type.isAnonymous) return null;
          if (ww = ow.index >= 0 ? ow.index + dw : dw < 0 ? -1 : ow._parent._tree.children.length, ow = ow._parent, !ow) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(ww) {
        return this.nextChild(0, 1, ww, 2)
      }
      childBefore(ww) {
        return this.nextChild(this._tree.children.length - 1, -1, ww, -2)
      }
      prop(ww) {
        return this._tree.prop(ww)
      }
      enter(ww, dw) {
        let xw, sw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(sw & mw.IgnoreOverlays) && (xw = Ow.get(this._tree)) && xw.overlay) {
          let Kw = ww - this.from,
            ow = sw & mw.EnterBracketed && xw.bracketed;
          for (let {
              from: ww,
              to: sw
            }
            of xw.overlay)
            if ((dw > 0 || ow ? ww <= Kw : ww < Kw) && (dw < 0 || ow ? sw >= Kw : sw > Kw)) return new Iw(xw.tree, xw.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, ww, dw, sw)
      }
      nextSignificantParent() {
        let ww = this;
        for (; ww.type.isAnonymous && ww._parent;) ww = ww._parent;
        return ww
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

    function Nw(ww, dw, xw, sw) {
      let Kw = ww.cursor(),
        ow = [];
      if (!Kw.firstChild()) return ow;
      if (null != xw)
        for (let vw = !1; !vw;)
          if (vw = Kw.type.is(xw), !Kw.nextSibling()) return ow;
      for (;;) {
        if (null != sw && Kw.type.is(sw)) return ow;
        if (Kw.type.is(dw) && ow.push(Kw.node), !Kw.nextSibling()) return null == sw ? ow : []
      }
    }

    function Pw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dw.length - 1;
      for (let sw = ww; xw >= 0; sw = sw.parent) {
        if (!sw) return !1;
        if (!sw.type.isAnonymous) {
          if (dw[xw] && dw[xw] != sw.name) return !1;
          xw--
        }
      }
      return !0
    }
    class yw {
      constructor(ww, dw, xw, sw) {
        this.parent = ww, this.buffer = dw, this.index = xw, this.start = sw
      }
    }
    class Ew extends Vw {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(ww, dw, xw) {
        super(), this.context = ww, this._parent = dw, this.index = xw, this.type = ww.buffer.set.types[ww.buffer.buffer[xw]]
      }
      child(ww, dw, xw) {
        let {
          buffer: sw
        } = this.context, Kw = sw.findChild(this.index + 4, sw.buffer[this.index + 3], ww, dw - this.context.start, xw);
        return Kw < 0 ? null : new Ew(this.context, this, Kw)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(ww) {
        return this.child(1, ww, 2)
      }
      childBefore(ww) {
        return this.child(-1, ww, -2)
      }
      prop(ww) {
        return this.type.prop(ww)
      }
      enter(ww, dw) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & mw.ExcludeBuffers) return null;
        let {
          buffer: xw
        } = this.context, sw = xw.findChild(this.index + 4, xw.buffer[this.index + 3], dw > 0 ? 1 : -1, ww - this.context.start, dw);
        return sw < 0 ? null : new Ew(this.context, this, sw)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(ww) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + ww, ww, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: ww
        } = this.context, dw = ww.buffer[this.index + 3];
        return dw < (this._parent ? ww.buffer[this._parent.index + 3] : ww.buffer.length) ? new Ew(this.context, this._parent, dw) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: ww
        } = this.context, dw = this._parent ? this._parent.index + 4 : 0;
        return this.index == dw ? this.externalSibling(-1) : new Ew(this.context, this._parent, ww.findChild(dw, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let ww = [],
          dw = [],
          {
            buffer: xw
          } = this.context,
          sw = this.index + 4,
          Kw = xw.buffer[this.index + 3];
        if (Kw > sw) {
          let ow = xw.buffer[this.index + 1];
          ww.push(xw.slice(sw, Kw, ow)), dw.push(0)
        }
        return new Dw(this.type, ww, dw, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function fw(ww) {
      if (!ww.length) return null;
      let dw = 0,
        xw = ww[0];
      for (let ow = 1; ow < ww.length; ow++) {
        let sw = ww[ow];
        (sw.from > xw.from || sw.to < xw.to) && (xw = sw, dw = ow)
      }
      let sw = xw instanceof Iw && xw.index < 0 ? null : xw.parent,
        Kw = ww.slice();
      return sw ? Kw[dw] = sw : Kw.splice(dw, 1), new Jw(Kw, xw)
    }
    class Jw {
      constructor(ww, dw) {
        this.heads = ww, this.node = dw
      }
      get next() {
        return fw(this.heads)
      }
    }
    class pw {
      get name() {
        return this.type.name
      }
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = dw & ~mw.EnterBracketed, ww instanceof Iw) this.yieldNode(ww);
        else {
          this._tree = ww.context.parent, this.buffer = ww.context;
          for (let dw = ww._parent; dw; dw = dw._parent) this.stack.unshift(dw.index);
          this.bufferNode = ww, this.yieldBuf(ww.index)
        }
      }
      yieldNode(ww) {
        return !!ww && (this._tree = ww, this.type = ww.type, this.from = ww.from, this.to = ww.to, !0)
      }
      yieldBuf(ww, dw) {
        this.index = ww;
        let {
          start: xw,
          buffer: sw
        } = this.buffer;
        return this.type = dw || sw.set.types[sw.buffer[ww]], this.from = xw + sw.buffer[ww + 1], this.to = xw + sw.buffer[ww + 2], !0
      }
      yield(ww) {
        return !!ww && (ww instanceof Iw ? (this.buffer = null, this.yieldNode(ww)) : (this.buffer = ww.context, this.yieldBuf(ww.index, ww.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(ww, dw, xw) {
        if (!this.buffer) return this.yield(this._tree.nextChild(ww < 0 ? this._tree._tree.children.length - 1 : 0, ww, dw, xw, this.mode));
        let {
          buffer: sw
        } = this.buffer, Kw = sw.findChild(this.index + 4, sw.buffer[this.index + 3], ww, dw - this.buffer.start, xw);
        return !(Kw < 0) && (this.stack.push(this.index), this.yieldBuf(Kw))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(ww) {
        return this.enterChild(1, ww, 2)
      }
      childBefore(ww) {
        return this.enterChild(-1, ww, -2)
      }
      enter(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(xw & mw.ExcludeBuffers) && this.enterChild(1, ww, dw) : this.yield(this._tree.enter(ww, dw, xw))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & mw.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let ww = this.mode & mw.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(ww)
      }
      sibling(ww) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + ww, ww, 0, 4, this.mode));
        let {
          buffer: dw
        } = this.buffer, xw = this.stack.length - 1;
        if (ww < 0) {
          let ww = xw < 0 ? 0 : this.stack[xw] + 4;
          if (this.index != ww) return this.yieldBuf(dw.findChild(ww, this.index, -1, 0, 4))
        } else {
          let ww = dw.buffer[this.index + 3];
          if (ww < (xw < 0 ? dw.buffer.length : dw.buffer[this.stack[xw] + 3])) return this.yieldBuf(ww)
        }
        return xw < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + ww, ww, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(ww) {
        let dw, xw, {
          buffer: sw
        } = this;
        if (sw) {
          if (ww > 0) {
            if (this.index < sw.buffer.buffer.length) return !1
          } else
            for (let ww = 0; ww < this.index; ww++)
              if (sw.buffer.buffer[ww + 3] < this.index) return !1;
          ({
            index: dw,
            parent: xw
          } = sw)
        } else({
          index: dw,
          _parent: xw
        } = this._tree);
        for (; xw;
          ({
            index: dw,
            _parent: xw
          } = xw))
          if (dw > -1)
            for (let sw = dw + ww, Kw = ww < 0 ? -1 : xw._tree.children.length; sw != Kw; sw += ww) {
              let ww = xw._tree.children[sw];
              if (this.mode & mw.IncludeAnonymous || ww instanceof tw || !ww.type.isAnonymous || Tw(ww)) return !1
            }
        return !0
      }
      move(ww, dw) {
        if (dw && this.enterChild(ww, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(ww)) return !0;
          if (this.atLastNode(ww) || !this.parent()) return !1
        }
      }
      next() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, ww)
      }
      prev() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, ww)
      }
      moveTo(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (dw < 1 ? this.from >= ww : this.from > ww) || (dw > -1 ? this.to <= ww : this.to < ww)) && this.parent(););
        for (; this.enterChild(1, ww, dw););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let ww = this.bufferNode,
          dw = null,
          xw = 0;
        if (ww && ww.context == this.buffer) ww: for (let sw = this.index, Kw = this.stack.length; Kw >= 0;) {
          for (let ow = ww; ow; ow = ow._parent)
            if (ow.index == sw) {
              if (sw == this.index) return ow;
              dw = ow, xw = Kw + 1;
              break ww
            } sw = this.stack[--Kw]
        }
        for (let sw = xw; sw < this.stack.length; sw++) dw = new Ew(this.buffer, dw, this.stack[sw]);
        return this.bufferNode = new Ew(this.buffer, dw, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(ww, dw) {
        for (let xw = 0;;) {
          let sw = !1;
          if (this.type.isAnonymous || !1 !== ww(this)) {
            if (this.firstChild()) {
              xw++;
              continue
            }
            this.type.isAnonymous || (sw = !0)
          }
          for (;;) {
            if (sw && dw && dw(this), sw = this.type.isAnonymous, !xw) return;
            if (this.nextSibling()) break;
            this.parent(), xw--, sw = !0
          }
        }
      }
      matchContext(ww) {
        if (!this.buffer) return Pw(this.node.parent, ww);
        let {
          buffer: dw
        } = this.buffer, {
          types: xw
        } = dw.set;
        for (let sw = ww.length - 1, Kw = this.stack.length - 1; sw >= 0; Kw--) {
          if (Kw < 0) return Pw(this._tree, ww, sw);
          let ow = xw[dw.buffer[this.stack[Kw]]];
          if (!ow.isAnonymous) {
            if (ww[sw] && ww[sw] != ow.name) return !1;
            sw--
          }
        }
        return !0
      }
    }

    function Tw(ww) {
      return ww.children.some((ww => ww instanceof tw || !ww.type.isAnonymous || Tw(ww)))
    }
    const Uw = new WeakMap;

    function iw(ww, dw) {
      if (!ww.isAnonymous || dw instanceof tw || dw.type != ww) return 1;
      let xw = Uw.get(dw);
      if (null == xw) {
        xw = 1;
        for (let sw of dw.children) {
          if (sw.type != ww || !(sw instanceof Dw)) {
            xw = 1;
            break
          }
          xw += iw(ww, sw)
        }
        Uw.set(dw, xw)
      }
      return xw
    }

    function aw(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww) {
      let Sw = 0;
      for (let mw = sw; mw < Kw; mw++) Sw += iw(ww, dw[mw]);
      let Cw = Math.ceil(1.5 * Sw / 8),
        Hw = [],
        bw = [];
      return function dw(xw, sw, Kw, vw, Ow) {
        for (let Sw = Kw; Sw < vw;) {
          let Kw = Sw,
            mw = sw[Sw],
            Dw = iw(ww, xw[Sw]);
          for (Sw++; Sw < vw; Sw++) {
            let dw = iw(ww, xw[Sw]);
            if (Dw + dw >= Cw) break;
            Dw += dw
          }
          if (Sw == Kw + 1) {
            if (Dw > Cw) {
              let ww = xw[Kw];
              dw(ww.children, ww.positions, 0, ww.children.length, sw[Kw] + Ow);
              continue
            }
            Hw.push(xw[Kw])
          } else {
            let dw = sw[Sw - 1] + xw[Sw - 1].length - mw;
            Hw.push(aw(ww, xw, sw, Kw, Sw, mw, dw, null, Ww))
          }
          bw.push(mw + Ow - ow)
        }
      }(dw, xw, sw, Kw, 0), (Ow || Ww)(Hw, bw, vw)
    }
    class Aw {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(ww, dw, xw) {
        let sw = this.map.get(ww);
        sw || this.map.set(ww, sw = new Map), sw.set(dw, xw)
      }
      getBuffer(ww, dw) {
        let xw = this.map.get(ww);
        return xw && xw.get(dw)
      }
      set(ww, dw) {
        ww instanceof Ew ? this.setBuffer(ww.context.buffer, ww.index, dw) : ww instanceof Iw && this.map.set(ww.tree, dw)
      }
      get(ww) {
        return ww instanceof Ew ? this.getBuffer(ww.context.buffer, ww.index) : ww instanceof Iw ? this.map.get(ww.tree) : void 0
      }
      cursorSet(ww, dw) {
        ww.buffer ? this.setBuffer(ww.buffer.buffer, ww.index, dw) : this.map.set(ww.tree, dw)
      }
      cursorGet(ww) {
        return ww.buffer ? this.getBuffer(ww.buffer.buffer, ww.index) : this.map.get(ww.tree)
      }
    }
    class jw {
      constructor(ww, dw, xw, sw) {
        let Kw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          ow = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = ww, this.to = dw, this.tree = xw, this.offset = sw, this.open = (Kw ? 1 : 0) | (ow ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          sw = [new jw(0, ww.length, ww, 0, !1, xw)];
        for (let Kw of dw) Kw.to > ww.length && sw.push(Kw);
        return sw
      }
      static applyChanges(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!dw.length) return ww;
        let sw = [],
          Kw = 1,
          ow = ww.length ? ww[0] : null;
        for (let vw = 0, Ow = 0, Ww = 0;; vw++) {
          let Sw = vw < dw.length ? dw[vw] : null,
            Cw = Sw ? Sw.fromA : 1e9;
          if (Cw - Ow >= xw)
            for (; ow && ow.from < Cw;) {
              let dw = ow;
              if (Ow >= dw.from || Cw <= dw.to || Ww) {
                let ww = Math.max(dw.from, Ow) - Ww,
                  xw = Math.min(dw.to, Cw) - Ww;
                dw = ww >= xw ? null : new jw(ww, xw, dw.tree, dw.offset + Ww, vw > 0, !!Sw)
              }
              if (dw && sw.push(dw), ow.to > Cw) break;
              ow = Kw < ww.length ? ww[Kw++] : null
            }
          if (!Sw) break;
          Ow = Sw.toA, Ww = Sw.toA - Sw.toB
        }
        return sw
      }
    }
    class hw {
      startParse(ww, dw, xw) {
        return "string" == typeof ww && (ww = new qw(ww)), xw = xw ? xw.length ? xw.map((ww => new ow(ww.from, ww.to))) : [new ow(0, 0)] : [new ow(0, ww.length)], this.createParse(ww, dw || [], xw)
      }
      parse(ww, dw, xw) {
        let sw = this.startParse(ww, dw, xw);
        for (;;) {
          let ww = sw.advance();
          if (ww) return ww
        }
      }
    }
    class qw {
      constructor(ww) {
        this.string = ww
      }
      get length() {
        return this.string.length
      }
      chunk(ww) {
        return this.string.slice(ww)
      }
      get lineChunks() {
        return !1
      }
      read(ww, dw) {
        return this.string.slice(ww, dw)
      }
    }
    new vw({
      perNode: !0
    })
  },
  55160: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => bw,
      f: () => Ww,
      h: () => Hw,
      l: () => Uw
    });
    var sw = xw(55157);
    let Kw = 0;
    class ow {
      constructor(ww, dw, xw, sw) {
        this.name = ww, this.set = dw, this.base = xw, this.modified = sw, this.id = Kw++
      }
      toString() {
        let {
          name: ww
        } = this;
        for (let dw of this.modified) dw.name && (ww = `${dw.name}(${ww})`);
        return ww
      }
      static define(ww, dw) {
        let xw = "string" == typeof ww ? ww : "?";
        if (ww instanceof ow && (dw = ww), null === dw || void 0 === dw ? void 0 : dw.base) throw new Error("Can not derive from a modified tag");
        let sw = new ow(xw, [], null, []);
        if (sw.set.push(sw), dw)
          for (let Kw of dw.set) sw.set.push(Kw);
        return sw
      }
      static defineModifier(ww) {
        let dw = new Ow(ww);
        return ww => ww.modified.indexOf(dw) > -1 ? ww : Ow.get(ww.base || ww, ww.modified.concat(dw).sort(((ww, dw) => ww.id - dw.id)))
      }
    }
    let vw = 0;
    class Ow {
      constructor(ww) {
        this.name = ww, this.instances = [], this.id = vw++
      }
      static get(ww, dw) {
        if (!dw.length) return ww;
        let xw = dw[0].instances.find((xw => {
          return xw.base == ww && (sw = dw, Kw = xw.modified, sw.length == Kw.length && sw.every(((ww, dw) => ww == Kw[dw])));
          var sw, Kw
        }));
        if (xw) return xw;
        let sw = [],
          Kw = new ow(ww.name, sw, ww, dw);
        for (let ow of dw) ow.instances.push(Kw);
        let vw = function(ww) {
          let dw = [
            []
          ];
          for (let xw = 0; xw < ww.length; xw++)
            for (let sw = 0, Kw = dw.length; sw < Kw; sw++) dw.push(dw[sw].concat(ww[xw]));
          return dw.sort(((ww, dw) => dw.length - ww.length))
        }(dw);
        for (let ow of ww.set)
          if (!ow.modified.length)
            for (let ww of vw) sw.push(Ow.get(ow, ww));
        return Kw
      }
    }

    function Ww(ww) {
      let dw = Object.create(null);
      for (let xw in ww) {
        let sw = ww[xw];
        Array.isArray(sw) || (sw = [sw]);
        for (let ww of xw.split(" "))
          if (ww) {
            let xw = [],
              Kw = 2,
              ow = ww;
            for (let dw = 0;;) {
              if ("..." == ow && dw > 0 && dw + 3 == ww.length) {
                Kw = 1;
                break
              }
              let sw = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(ow);
              if (!sw) throw new RangeError("Invalid path: " + ww);
              if (xw.push("*" == sw[0] ? "" : '"' == sw[0][0] ? JSON.parse(sw[0]) : sw[0]), dw += sw[0].length, dw == ww.length) break;
              let vw = ww[dw++];
              if (dw == ww.length && "!" == vw) {
                Kw = 0;
                break
              }
              if ("/" != vw) throw new RangeError("Invalid path: " + ww);
              ow = ww.slice(dw)
            }
            let vw = xw.length - 1,
              Ow = xw[vw];
            if (!Ow) throw new RangeError("Invalid path: " + ww);
            let Ww = new Cw(sw, Kw, vw > 0 ? xw.slice(0, vw) : null);
            dw[Ow] = Ww.sort(dw[Ow])
          }
      }
      return Sw.add(dw)
    }
    const Sw = new sw.g({
      combine(ww, dw) {
        let xw, sw, Kw;
        for (; ww || dw;) {
          if (!ww || dw && ww.depth >= dw.depth ? (Kw = dw, dw = dw.next) : (Kw = ww, ww = ww.next), xw && xw.mode == Kw.mode && !Kw.context && !xw.context) continue;
          let ow = new Cw(Kw.tags, Kw.mode, Kw.context);
          xw ? xw.next = ow : sw = ow, xw = ow
        }
        return sw
      }
    });
    class Cw {
      constructor(ww, dw, xw, sw) {
        this.tags = ww, this.mode = dw, this.context = xw, this.next = sw
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(ww) {
        return !ww || ww.depth < this.depth ? (this.next = ww, this) : (ww.next = this.sort(ww.next), ww)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function Hw(ww, dw) {
      let xw = Object.create(null);
      for (let ow of ww)
        if (Array.isArray(ow.tag))
          for (let ww of ow.tag) xw[ww.id] = ow.class;
        else xw[ow.tag.id] = ow.class;
      let {
        scope: sw,
        all: Kw = null
      } = dw || {};
      return {
        style: ww => {
          let dw = Kw;
          for (let sw of ww)
            for (let ww of sw.set) {
              let sw = xw[ww.id];
              if (sw) {
                dw = dw ? dw + " " + sw : sw;
                break
              }
            }
          return dw
        },
        scope: sw
      }
    }

    function bw(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ww.length,
        ow = new mw(sw, Array.isArray(dw) ? dw : [dw], xw);
      ow.highlightRange(ww.cursor(), sw, Kw, "", ow.highlighters), ow.flush(Kw)
    }
    Cw.empty = new Cw([], 2, null);
    class mw {
      constructor(ww, dw, xw) {
        this.at = ww, this.highlighters = dw, this.span = xw, this.class = ""
      }
      startSpan(ww, dw) {
        dw != this.class && (this.flush(ww), ww > this.at && (this.at = ww), this.class = dw)
      }
      flush(ww) {
        ww > this.at && this.class && this.span(this.at, ww, this.class)
      }
      highlightRange(ww, dw, xw, Kw, ow) {
        let {
          type: vw,
          from: Ow,
          to: Ww
        } = ww;
        if (Ow >= xw || Ww <= dw) return;
        vw.isTop && (ow = this.highlighters.filter((ww => !ww.scope || ww.scope(vw))));
        let Hw = Kw,
          bw = function(ww) {
            let dw = ww.type.prop(Sw);
            for (; dw && dw.context && !ww.matchContext(dw.context);) dw = dw.next;
            return dw || null
          }(ww) || Cw.empty,
          mw = function(ww, dw) {
            let xw = null;
            for (let sw of ww) {
              let ww = sw.style(dw);
              ww && (xw = xw ? xw + " " + ww : ww)
            }
            return xw
          }(ow, bw.tags);
        if (mw && (Hw && (Hw += " "), Hw += mw, 1 == bw.mode && (Kw += (Kw ? " " : "") + mw)), this.startSpan(Math.max(dw, Ow), Hw), bw.opaque) return;
        let Dw = ww.tree && ww.tree.prop(sw.g.mounted);
        if (Dw && Dw.overlay) {
          let sw = ww.node.enter(Dw.overlay[0].from + Ow, 1),
            vw = this.highlighters.filter((ww => !ww.scope || ww.scope(Dw.tree.type))),
            Sw = ww.firstChild();
          for (let Cw = 0, bw = Ow;; Cw++) {
            let mw = Cw < Dw.overlay.length ? Dw.overlay[Cw] : null,
              Yw = mw ? mw.from + Ow : Ww,
              tw = Math.max(dw, bw),
              Mw = Math.min(xw, Yw);
            if (tw < Mw && Sw)
              for (; ww.from < Mw && (this.highlightRange(ww, tw, Mw, Kw, ow), this.startSpan(Math.min(Mw, ww.to), Hw), !(ww.to >= Yw) && ww.nextSibling()););
            if (!mw || Yw > xw) break;
            bw = mw.to + Ow, bw > dw && (this.highlightRange(sw.cursor(), Math.max(dw, mw.from + Ow), Math.min(xw, bw), "", vw), this.startSpan(Math.min(xw, bw), Hw))
          }
          Sw && ww.parent()
        } else if (ww.firstChild()) {
          Dw && (Kw = "");
          do {
            if (!(ww.to <= dw)) {
              if (ww.from >= xw) break;
              this.highlightRange(ww, dw, xw, Kw, ow), this.startSpan(Math.min(xw, ww.to), Hw)
            }
          } while (ww.nextSibling());
          ww.parent()
        }
      }
    }
    const Dw = ow.define,
      Yw = Dw(),
      tw = Dw(),
      Mw = Dw(tw),
      nw = Dw(tw),
      Vw = Dw(),
      Iw = Dw(Vw),
      Nw = Dw(Vw),
      Pw = Dw(),
      yw = Dw(Pw),
      Ew = Dw(),
      fw = Dw(),
      Jw = Dw(),
      pw = Dw(Jw),
      Tw = Dw(),
      Uw = {
        comment: Yw,
        lineComment: Dw(Yw),
        blockComment: Dw(Yw),
        docComment: Dw(Yw),
        name: tw,
        variableName: Dw(tw),
        typeName: Mw,
        tagName: Dw(Mw),
        propertyName: nw,
        attributeName: Dw(nw),
        className: Dw(tw),
        labelName: Dw(tw),
        namespace: Dw(tw),
        macroName: Dw(tw),
        literal: Vw,
        string: Iw,
        docString: Dw(Iw),
        character: Dw(Iw),
        attributeValue: Dw(Iw),
        number: Nw,
        integer: Dw(Nw),
        float: Dw(Nw),
        bool: Dw(Vw),
        regexp: Dw(Vw),
        escape: Dw(Vw),
        color: Dw(Vw),
        url: Dw(Vw),
        keyword: Ew,
        self: Dw(Ew),
        null: Dw(Ew),
        atom: Dw(Ew),
        unit: Dw(Ew),
        modifier: Dw(Ew),
        operatorKeyword: Dw(Ew),
        controlKeyword: Dw(Ew),
        definitionKeyword: Dw(Ew),
        moduleKeyword: Dw(Ew),
        operator: fw,
        derefOperator: Dw(fw),
        arithmeticOperator: Dw(fw),
        logicOperator: Dw(fw),
        bitwiseOperator: Dw(fw),
        compareOperator: Dw(fw),
        updateOperator: Dw(fw),
        definitionOperator: Dw(fw),
        typeOperator: Dw(fw),
        controlOperator: Dw(fw),
        punctuation: Jw,
        separator: Dw(Jw),
        bracket: pw,
        angleBracket: Dw(pw),
        squareBracket: Dw(pw),
        paren: Dw(pw),
        brace: Dw(pw),
        content: Pw,
        heading: yw,
        heading1: Dw(yw),
        heading2: Dw(yw),
        heading3: Dw(yw),
        heading4: Dw(yw),
        heading5: Dw(yw),
        heading6: Dw(yw),
        contentSeparator: Dw(Pw),
        list: Dw(Pw),
        quote: Dw(Pw),
        emphasis: Dw(Pw),
        strong: Dw(Pw),
        link: Dw(Pw),
        monospace: Dw(Pw),
        strikethrough: Dw(Pw),
        inserted: Dw(),
        deleted: Dw(),
        changed: Dw(),
        invalid: Dw(),
        meta: Tw,
        documentMeta: Dw(Tw),
        annotation: Dw(Tw),
        processingInstruction: Dw(Tw),
        definition: ow.defineModifier("definition"),
        constant: ow.defineModifier("constant"),
        function: ow.defineModifier("function"),
        standard: ow.defineModifier("standard"),
        local: ow.defineModifier("local"),
        special: ow.defineModifier("special")
      };
    for (let iw in Uw) {
      let ww = Uw[iw];
      ww instanceof ow && (ww.name = iw)
    }
    Hw([{
      tag: Uw.link,
      class: "tok-link"
    }, {
      tag: Uw.heading,
      class: "tok-heading"
    }, {
      tag: Uw.emphasis,
      class: "tok-emphasis"
    }, {
      tag: Uw.strong,
      class: "tok-strong"
    }, {
      tag: Uw.keyword,
      class: "tok-keyword"
    }, {
      tag: Uw.atom,
      class: "tok-atom"
    }, {
      tag: Uw.bool,
      class: "tok-bool"
    }, {
      tag: Uw.url,
      class: "tok-url"
    }, {
      tag: Uw.labelName,
      class: "tok-labelName"
    }, {
      tag: Uw.inserted,
      class: "tok-inserted"
    }, {
      tag: Uw.deleted,
      class: "tok-deleted"
    }, {
      tag: Uw.literal,
      class: "tok-literal"
    }, {
      tag: Uw.string,
      class: "tok-string"
    }, {
      tag: Uw.number,
      class: "tok-number"
    }, {
      tag: [Uw.regexp, Uw.escape, Uw.special(Uw.string)],
      class: "tok-string2"
    }, {
      tag: Uw.variableName,
      class: "tok-variableName"
    }, {
      tag: Uw.local(Uw.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: Uw.definition(Uw.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: Uw.special(Uw.variableName),
      class: "tok-variableName2"
    }, {
      tag: Uw.definition(Uw.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: Uw.typeName,
      class: "tok-typeName"
    }, {
      tag: Uw.namespace,
      class: "tok-namespace"
    }, {
      tag: Uw.className,
      class: "tok-className"
    }, {
      tag: Uw.macroName,
      class: "tok-macroName"
    }, {
      tag: Uw.propertyName,
      class: "tok-propertyName"
    }, {
      tag: Uw.operator,
      class: "tok-operator"
    }, {
      tag: Uw.comment,
      class: "tok-comment"
    }, {
      tag: Uw.meta,
      class: "tok-meta"
    }, {
      tag: Uw.invalid,
      class: "tok-invalid"
    }, {
      tag: Uw.punctuation,
      class: "tok-punctuation"
    }])
  },
  55172: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow.g,
      f: () => vw.r,
      h: () => vw.B,
      i: () => vw.F,
      l: () => Ow.j,
      n: () => fx,
      o: () => Ow.R,
      s: () => Ow.kb
    });
    var sw = xw(1932),
      Kw = xw(1929),
      ow = xw(66),
      vw = xw(55133),
      Ow = xw(55142),
      Ww = xw(55153),
      Sw = xw(55157);

    function Cw(ww, dw) {
      return xw => {
        let {
          state: sw,
          dispatch: Kw
        } = xw;
        if (sw.readOnly) return !1;
        let ow = ww(dw, sw);
        return !!ow && (Kw(sw.update(ow)), !0)
      }
    }
    const Hw = Cw(Mw, 0),
      bw = Cw(tw, 0),
      mw = Cw(((ww, dw) => tw(ww, dw, function(ww) {
        let dw = [];
        for (let xw of ww.selection.Fb) {
          let sw = ww.doc.lineAt(xw.from),
            Kw = xw.to <= sw.to ? sw : ww.doc.lineAt(xw.to);
          Kw.from > sw.from && Kw.from == xw.to && (Kw = xw.to == sw.to + 1 ? sw : ww.doc.lineAt(xw.to - 1));
          let ow = dw.length - 1;
          ow >= 0 && dw[ow].to > sw.from ? dw[ow].to = Kw.to : dw.push({
            from: sw.from + /^\s*/.exec(sw.text)[0].length,
            to: Kw.to
          })
        }
        return dw
      }(dw))), 0);

    function Dw(ww, dw) {
      let xw = ww.languageDataAt("commentTokens", dw, 1);
      return xw.length ? xw[0] : {}
    }
    const Yw = 50;

    function tw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dw.selection.Fb,
        sw = xw.map((ww => Dw(dw, ww.from).block));
      if (!sw.every((ww => ww))) return null;
      let Kw = xw.map(((ww, xw) => function(ww, dw, xw, sw) {
        let Kw, ow, {
            open: vw,
            close: Ow
          } = dw,
          Ww = ww.sliceDoc(xw - Yw, xw),
          Sw = ww.sliceDoc(sw, sw + Yw),
          Cw = /\s*$/.exec(Ww)[0].length,
          Hw = /^\s*/.exec(Sw)[0].length,
          bw = Ww.length - Cw;
        if (Ww.slice(bw - vw.length, bw) == vw && Sw.slice(Hw, Hw + Ow.length) == Ow) return {
          open: {
            pos: xw - Cw,
            margin: Cw && 1
          },
          close: {
            pos: sw + Hw,
            margin: Hw && 1
          }
        };
        sw - xw <= 2 * Yw ? Kw = ow = ww.sliceDoc(xw, sw) : (Kw = ww.sliceDoc(xw, xw + Yw), ow = ww.sliceDoc(sw - Yw, sw));
        let mw = /^\s*/.exec(Kw)[0].length,
          Dw = /\s*$/.exec(ow)[0].length,
          tw = ow.length - Dw - Ow.length;
        return Kw.slice(mw, mw + vw.length) == vw && ow.slice(tw, tw + Ow.length) == Ow ? {
          open: {
            pos: xw + mw + vw.length,
            margin: /\s/.test(Kw.charAt(mw + vw.length)) ? 1 : 0
          },
          close: {
            pos: sw - Dw - Ow.length,
            margin: /\s/.test(ow.charAt(tw - 1)) ? 1 : 0
          }
        } : null
      }(dw, sw[xw], ww.from, ww.to)));
      if (2 != ww && !Kw.every((ww => ww))) return {
        changes: dw.changes(xw.map(((ww, dw) => Kw[dw] ? [] : [{
          from: ww.from,
          insert: sw[dw].open + " "
        }, {
          from: ww.to,
          insert: " " + sw[dw].close
        }])))
      };
      if (1 != ww && Kw.some((ww => ww))) {
        let ww = [];
        for (let dw, xw = 0; xw < Kw.length; xw++)
          if (dw = Kw[xw]) {
            let Kw = sw[xw],
              {
                open: ow,
                close: vw
              } = dw;
            ww.push({
              from: ow.pos - Kw.open.length,
              to: ow.pos + ow.margin
            }, {
              from: vw.pos - vw.margin,
              to: vw.pos + Kw.close.length
            })
          } return {
          changes: ww
        }
      }
      return null
    }

    function Mw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dw.selection.Fb,
        sw = [],
        Kw = -1;
      ww: for (let {
          from: ow,
          to: vw
        }
        of xw) {
        let ww, xw = sw.length,
          Ow = 1e9;
        for (let Ww = ow; Ww <= vw;) {
          let xw = dw.doc.lineAt(Ww);
          if (void 0 == ww && (ww = Dw(dw, xw.from).line, !ww)) continue ww;
          if (xw.from > Kw && (ow == vw || vw > xw.from)) {
            Kw = xw.from;
            let dw = /^\s*/.exec(xw.text)[0].length,
              ow = dw == xw.length,
              vw = xw.text.slice(dw, dw + ww.length) == ww ? dw : -1;
            dw < xw.text.length && dw < Ow && (Ow = dw), sw.push({
              line: xw,
              comment: vw,
              token: ww,
              indent: dw,
              empty: ow,
              single: !1
            })
          }
          Ww = xw.to + 1
        }
        if (Ow < 1e9)
          for (let dw = xw; dw < sw.length; dw++) sw[dw].indent < sw[dw].line.text.length && (sw[dw].indent = Ow);
        sw.length == xw + 1 && (sw[xw].single = !0)
      }
      if (2 != ww && sw.some((ww => ww.comment < 0 && (!ww.empty || ww.single)))) {
        let ww = [];
        for (let {
            line: dw,
            token: Kw,
            indent: ow,
            empty: vw,
            single: Ow
          }
          of sw) !Ow && vw || ww.push({
          from: dw.from + ow,
          insert: Kw + " "
        });
        let xw = dw.changes(ww);
        return {
          changes: xw,
          selection: dw.selection.map(xw, 1)
        }
      }
      if (1 != ww && sw.some((ww => ww.comment >= 0))) {
        let ww = [];
        for (let {
            line: dw,
            comment: xw,
            token: Kw
          }
          of sw)
          if (xw >= 0) {
            let sw = dw.from + xw,
              ow = sw + Kw.length;
            " " == dw.text[ow - dw.from] && ow++, ww.push({
              from: sw,
              to: ow
            })
          } return {
          changes: ww
        }
      }
      return null
    }
    const nw = vw.d.define(),
      Vw = vw.d.define(),
      Iw = vw.m.define(),
      Nw = vw.m.define({
        combine: ww => (0, vw.Q)(ww, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (ww, dw) => dw
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (ww, dw) => (xw, sw) => ww(xw, sw) || dw(xw, sw)
        })
      }),
      Pw = vw.F.define({
        create: () => lw.empty,
        update(ww, dw) {
          let xw = dw.state.facet(Nw),
            sw = dw.annotation(nw);
          if (sw) {
            let Kw = Tw.fromTransaction(dw, sw.selection),
              ow = sw.side,
              vw = 0 == ow ? ww.undone : ww.done;
            return vw = Kw ? Uw(vw, vw.length, xw.minDepth, Kw) : jw(vw, dw.startState.selection), new lw(0 == ow ? sw.rest : vw, 0 == ow ? vw : sw.rest)
          }
          let Kw = dw.annotation(Vw);
          if ("full" != Kw && "before" != Kw || (ww = ww.isolate()), !1 === dw.annotation(vw.J.addToHistory)) return dw.changes.empty ? ww : ww.addMapping(dw.changes.desc);
          let ow = Tw.fromTransaction(dw),
            Ow = dw.annotation(vw.J.time),
            Ww = dw.annotation(vw.J.userEvent);
          return ow ? ww = ww.addChanges(ow, Ow, Ww, xw, dw) : dw.selection && (ww = ww.addSelection(dw.startState.selection, Ow, Ww, xw.newGroupDelay)), "full" != Kw && "after" != Kw || (ww = ww.isolate()), ww
        },
        toJSON: ww => ({
          done: ww.done.map((ww => ww.toJSON())),
          undone: ww.undone.map((ww => ww.toJSON()))
        }),
        fromJSON: ww => new lw(ww.done.map(Tw.fromJSON), ww.undone.map(Tw.fromJSON))
      });

    function yw(ww, dw) {
      return function(xw) {
        let {
          state: sw,
          dispatch: Kw
        } = xw;
        if (!dw && sw.readOnly) return !1;
        let ow = sw.field(Pw, !1);
        if (!ow) return !1;
        let vw = ow.pop(ww, sw, dw);
        return !!vw && (Kw(vw), !0)
      }
    }
    const Ew = yw(0, !1),
      fw = yw(1, !1),
      Jw = yw(0, !0),
      pw = yw(1, !0);
    class Tw {
      constructor(ww, dw, xw, sw, Kw) {
        this.changes = ww, this.effects = dw, this.mapped = xw, this.startSelection = sw, this.selectionsAfter = Kw
      }
      setSelAfter(ww) {
        return new Tw(this.changes, this.effects, this.mapped, this.startSelection, ww)
      }
      toJSON() {
        var ww, dw, xw;
        return {
          changes: null === (ww = this.changes) || void 0 === ww ? void 0 : ww.toJSON(),
          mapped: null === (dw = this.mapped) || void 0 === dw ? void 0 : dw.toJSON(),
          startSelection: null === (xw = this.startSelection) || void 0 === xw ? void 0 : xw.toJSON(),
          selectionsAfter: this.selectionsAfter.map((ww => ww.toJSON()))
        }
      }
      static fromJSON(ww) {
        return new Tw(ww.changes && vw.ChangeSet.fromJSON(ww.changes), [], ww.mapped && vw.e.fromJSON(ww.mapped), ww.startSelection && vw.k.fromJSON(ww.startSelection), ww.selectionsAfter.map(vw.k.fromJSON))
      }
      static fromTransaction(ww, dw) {
        let xw = aw;
        for (let sw of ww.startState.facet(Iw)) {
          let dw = sw(ww);
          dw.length && (xw = xw.concat(dw))
        }
        return !xw.length && ww.changes.empty ? null : new Tw(ww.changes.invert(ww.startState.doc), xw, void 0, dw || ww.startState.selection, aw)
      }
      static selection(ww) {
        return new Tw(void 0, aw, void 0, void 0, ww)
      }
    }

    function Uw(ww, dw, xw, sw) {
      let Kw = dw + 1 > xw + 20 ? dw - xw - 1 : 0,
        ow = ww.slice(Kw, dw);
      return ow.push(sw), ow
    }

    function iw(ww, dw) {
      return ww.length ? dw.length ? ww.concat(dw) : ww : dw
    }
    const aw = [],
      Aw = 200;

    function jw(ww, dw) {
      if (ww.length) {
        let xw = ww[ww.length - 1],
          sw = xw.selectionsAfter.slice(Math.max(0, xw.selectionsAfter.length - Aw));
        return sw.length && sw[sw.length - 1].eq(dw) ? ww : (sw.push(dw), Uw(ww, ww.length - 1, 1e9, xw.setSelAfter(sw)))
      }
      return [Tw.selection([dw])]
    }

    function hw(ww) {
      let dw = ww[ww.length - 1],
        xw = ww.slice();
      return xw[ww.length - 1] = dw.setSelAfter(dw.selectionsAfter.slice(0, dw.selectionsAfter.length - 1)), xw
    }

    function qw(ww, dw) {
      if (!ww.length) return ww;
      let xw = ww.length,
        sw = aw;
      for (; xw;) {
        let Kw = uw(ww[xw - 1], dw, sw);
        if (Kw.changes && !Kw.changes.empty || Kw.effects.length) {
          let dw = ww.slice(0, xw);
          return dw[xw - 1] = Kw, dw
        }
        dw = Kw.mapped, xw--, sw = Kw.selectionsAfter
      }
      return sw.length ? [Tw.selection(sw)] : aw
    }

    function uw(ww, dw, xw) {
      let sw = iw(ww.selectionsAfter.length ? ww.selectionsAfter.map((ww => ww.map(dw))) : aw, xw);
      if (!ww.changes) return Tw.selection(sw);
      let Kw = ww.changes.map(dw),
        ow = dw.mapDesc(ww.changes, !0),
        Ow = ww.mapped ? ww.mapped.composeDesc(ow) : ow;
      return new Tw(Kw, vw.B.mapEffects(ww.effects, dw), Ow, ww.startSelection.map(ow), sw)
    }
    const rw = /^(input\.type|delete)($|\.)/;
    class lw {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = ww, this.undone = dw, this.prevTime = xw, this.prevUserEvent = sw
      }
      isolate() {
        return this.prevTime ? new lw(this.done, this.undone) : this
      }
      addChanges(ww, dw, xw, sw, Kw) {
        let ow = this.done,
          Ow = ow[ow.length - 1];
        return ow = Ow && Ow.changes && !Ow.changes.empty && ww.changes && (!xw || rw.test(xw)) && (!Ow.selectionsAfter.length && dw - this.prevTime < sw.newGroupDelay && sw.joinToEvent(Kw, function(ww, dw) {
          let xw = [],
            sw = !1;
          return ww.iterChangedRanges(((ww, dw) => xw.push(ww, dw))), dw.iterChangedRanges(((ww, dw, Kw, ow) => {
            for (let vw = 0; vw < xw.length;) {
              let ww = xw[vw++],
                dw = xw[vw++];
              ow >= ww && Kw <= dw && (sw = !0)
            }
          })), sw
        }(Ow.changes, ww.changes)) || "input.type.compose" == xw) ? Uw(ow, ow.length - 1, sw.minDepth, new Tw(ww.changes.compose(Ow.changes), iw(vw.B.mapEffects(ww.effects, Ow.changes), Ow.effects), Ow.mapped, Ow.startSelection, aw)) : Uw(ow, ow.length, sw.minDepth, ww), new lw(ow, aw, dw, xw)
      }
      addSelection(ww, dw, xw, sw) {
        let Kw = this.done.length ? this.done[this.done.length - 1].selectionsAfter : aw;
        return Kw.length > 0 && dw - this.prevTime < sw && xw == this.prevUserEvent && xw && /^select($|\.)/.test(xw) && (ow = Kw[Kw.length - 1], vw = ww, ow.Fb.length == vw.Fb.length && 0 === ow.Fb.filter(((ww, dw) => ww.empty != vw.Fb[dw].empty)).length) ? this : new lw(jw(this.done, ww), this.undone, dw, xw);
        var ow, vw
      }
      addMapping(ww) {
        return new lw(qw(this.done, ww), qw(this.undone, ww), this.prevTime, this.prevUserEvent)
      }
      pop(ww, dw, xw) {
        let sw = 0 == ww ? this.done : this.undone;
        if (0 == sw.length) return null;
        let Kw = sw[sw.length - 1],
          ow = Kw.selectionsAfter[0] || (Kw.startSelection ? Kw.startSelection.map(Kw.changes.invertedDesc, 1) : dw.selection);
        if (xw && Kw.selectionsAfter.length) return dw.update({
          selection: Kw.selectionsAfter[Kw.selectionsAfter.length - 1],
          annotations: nw.of({
            side: ww,
            rest: hw(sw),
            selection: ow
          }),
          userEvent: 0 == ww ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (Kw.changes) {
          let xw = 1 == sw.length ? aw : sw.slice(0, sw.length - 1);
          return Kw.mapped && (xw = qw(xw, Kw.mapped)), dw.update({
            changes: Kw.changes,
            selection: Kw.startSelection,
            effects: Kw.effects,
            annotations: nw.of({
              side: ww,
              rest: xw,
              selection: ow
            }),
            filter: !1,
            userEvent: 0 == ww ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    lw.empty = new lw(aw, aw);
    const kw = [{
      key: "Mod-z",
      run: Ew,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: fw,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: fw,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: Jw,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: pw,
      preventDefault: !0
    }];

    function Qw(ww, dw) {
      return vw.k.create(ww.Fb.map(dw), ww.mainIndex)
    }

    function Rw(ww, dw) {
      return ww.update({
        selection: dw,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function zw(ww, dw) {
      let {
        state: xw,
        dispatch: sw
      } = ww, Kw = Qw(xw.selection, dw);
      return !Kw.eq(xw.selection, !0) && (sw(Rw(xw, Kw)), !0)
    }

    function ew(ww, dw) {
      return vw.k.cursor(dw ? ww.to : ww.from)
    }

    function Gw(ww, dw) {
      return zw(ww, (xw => xw.empty ? ww.moveByChar(xw, dw) : ew(xw, dw)))
    }

    function Fw(ww) {
      return ww.textDirectionAt(ww.state.selection.main.head) == Ow.f.LTR
    }
    const Zw = ww => Gw(ww, !Fw(ww)),
      Xw = ww => Gw(ww, Fw(ww));

    function Bw(ww, dw) {
      return zw(ww, (xw => xw.empty ? ww.moveByGroup(xw, dw) : ew(xw, dw)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function Lw(ww, dw, xw) {
      if (dw.type.prop(xw)) return !0;
      let sw = dw.to - dw.from;
      return sw && (sw > 2 || /[^\s,.;:]/.test(ww.sliceDoc(dw.from, dw.to))) || dw.firstChild
    }

    function gw(ww, dw, xw) {
      let sw, Kw, ow = (0, Ww.kb)(ww).resolveInner(dw.head),
        Ow = xw ? Sw.g.closedBy : Sw.g.openedBy;
      for (let vw = dw.head;;) {
        let dw = xw ? ow.childAfter(vw) : ow.childBefore(vw);
        if (!dw) break;
        Lw(ww, dw, Ow) ? ow = dw : vw = xw ? dw.to : dw.from
      }
      return Kw = ow.type.prop(Ow) && (sw = xw ? (0, Ww.db)(ww, ow.from, 1) : (0, Ww.db)(ww, ow.to, -1)) && sw.matched ? xw ? sw.end.to : sw.end.from : xw ? ow.to : ow.from, vw.k.cursor(Kw, xw ? -1 : 1)
    }

    function wd(ww, dw) {
      return zw(ww, (xw => {
        if (!xw.empty) return ew(xw, dw);
        let sw = ww.moveVertically(xw, dw);
        return sw.head != xw.head ? sw : ww.moveToLineBoundary(xw, dw)
      }))
    }
    const dd = ww => wd(ww, !1),
      xd = ww => wd(ww, !0);

    function sd(ww) {
      let dw, xw = ww.scrollDOM.clientHeight < ww.scrollDOM.scrollHeight - 2,
        sw = 0,
        Kw = 0;
      if (xw) {
        for (let dw of ww.state.facet(Ow.g.scrollMargins)) {
          let xw = dw(ww);
          (null === xw || void 0 === xw ? void 0 : xw.top) && (sw = Math.max(null === xw || void 0 === xw ? void 0 : xw.top, sw)), (null === xw || void 0 === xw ? void 0 : xw.bottom) && (Kw = Math.max(null === xw || void 0 === xw ? void 0 : xw.bottom, Kw))
        }
        dw = ww.scrollDOM.clientHeight - sw - Kw
      } else dw = (ww.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: sw,
        marginBottom: Kw,
        selfScroll: xw,
        height: Math.max(ww.defaultLineHeight, dw - 5)
      }
    }

    function Kd(ww, dw) {
      let xw, sw = sd(ww),
        {
          state: Kw
        } = ww,
        ow = Qw(Kw.selection, (xw => xw.empty ? ww.moveVertically(xw, dw, sw.height) : ew(xw, dw)));
      if (ow.eq(Kw.selection)) return !1;
      if (sw.selfScroll) {
        let dw = ww.coordsAtPos(Kw.selection.main.head),
          vw = ww.scrollDOM.getBoundingClientRect(),
          Ww = vw.top + sw.marginTop,
          Sw = vw.bottom - sw.marginBottom;
        dw && dw.top > Ww && dw.bottom < Sw && (xw = Ow.g.scrollIntoView(ow.main.head, {
          y: "start",
          yMargin: dw.top - Ww
        }))
      }
      return ww.dispatch(Rw(Kw, ow), {
        effects: xw
      }), !0
    }
    const od = ww => Kd(ww, !1),
      vd = ww => Kd(ww, !0);

    function Od(ww, dw, xw) {
      let sw = ww.lineBlockAt(dw.head),
        Kw = ww.moveToLineBoundary(dw, xw);
      if (Kw.head == dw.head && Kw.head != (xw ? sw.to : sw.from) && (Kw = ww.moveToLineBoundary(dw, xw, !1)), !xw && Kw.head == sw.from && sw.length) {
        let xw = /^\s*/.exec(ww.state.sliceDoc(sw.from, Math.min(sw.from + 100, sw.to)))[0].length;
        xw && dw.head != sw.from + xw && (Kw = vw.k.cursor(sw.from + xw))
      }
      return Kw
    }

    function Wd(ww, dw, xw) {
      let sw = !1,
        Kw = Qw(ww.selection, (dw => {
          let Kw = (0, Ww.db)(ww, dw.head, -1) || (0, Ww.db)(ww, dw.head, 1) || dw.head > 0 && (0, Ww.db)(ww, dw.head - 1, 1) || dw.head < ww.doc.length && (0, Ww.db)(ww, dw.head + 1, -1);
          if (!Kw || !Kw.end) return dw;
          sw = !0;
          let ow = Kw.start.from == dw.head ? Kw.end.to : Kw.end.from;
          return xw ? vw.k.range(dw.anchor, ow) : vw.k.cursor(ow)
        }));
      return !!sw && (dw(Rw(ww, Kw)), !0)
    }

    function Sd(ww, dw) {
      let xw = Qw(ww.state.selection, (ww => {
        let xw = dw(ww);
        return vw.k.range(ww.anchor, xw.head, xw.goalColumn, xw.bidiLevel || void 0, xw.assoc)
      }));
      return !xw.eq(ww.state.selection) && (ww.dispatch(Rw(ww.state, xw)), !0)
    }

    function Cd(ww, dw) {
      return Sd(ww, (xw => ww.moveByChar(xw, dw)))
    }
    const Hd = ww => Cd(ww, !Fw(ww)),
      bd = ww => Cd(ww, Fw(ww));

    function md(ww, dw) {
      return Sd(ww, (xw => ww.moveByGroup(xw, dw)))
    }

    function Dd(ww, dw) {
      return Sd(ww, (xw => ww.moveVertically(xw, dw)))
    }
    const Yd = ww => Dd(ww, !1),
      td = ww => Dd(ww, !0);

    function cd(ww, dw) {
      return Sd(ww, (xw => ww.moveVertically(xw, dw, sd(ww).height)))
    }
    const Md = ww => cd(ww, !1),
      nd = ww => cd(ww, !0),
      Vd = ww => {
        let {
          state: dw,
          dispatch: xw
        } = ww;
        return xw(Rw(dw, {
          anchor: 0
        })), !0
      },
      Id = ww => {
        let {
          state: dw,
          dispatch: xw
        } = ww;
        return xw(Rw(dw, {
          anchor: dw.doc.length
        })), !0
      },
      Nd = ww => {
        let {
          state: dw,
          dispatch: xw
        } = ww;
        return xw(Rw(dw, {
          anchor: dw.selection.main.anchor,
          head: 0
        })), !0
      },
      Pd = ww => {
        let {
          state: dw,
          dispatch: xw
        } = ww;
        return xw(Rw(dw, {
          anchor: dw.selection.main.anchor,
          head: dw.doc.length
        })), !0
      };

    function yd(ww, dw) {
      let {
        state: xw
      } = ww, sw = xw.selection, Kw = xw.selection.Fb.slice();
      for (let ow of xw.selection.Fb) {
        let sw = xw.doc.lineAt(ow.head);
        if (dw ? sw.to < ww.state.doc.length : sw.from > 0)
          for (let xw = ow;;) {
            let ow = ww.moveVertically(xw, dw);
            if (ow.head < sw.from || ow.head > sw.to) {
              Kw.some((ww => ww.head == ow.head)) || Kw.push(ow);
              break
            }
            if (ow.head == xw.head) break;
            xw = ow
          }
      }
      return Kw.length != sw.Fb.length && (ww.dispatch(Rw(xw, vw.k.create(Kw, Kw.length - 1))), !0)
    }

    function Ed(ww, dw) {
      if (ww.state.readOnly) return !1;
      let xw = "delete.selection",
        {
          state: sw
        } = ww,
        Kw = sw.changeByRange((sw => {
          let {
            from: Kw,
            to: ow
          } = sw;
          if (Kw == ow) {
            let vw = dw(sw);
            vw < Kw ? (xw = "delete.backward", vw = fd(ww, vw, !1)) : vw > Kw && (xw = "delete.forward", vw = fd(ww, vw, !0)), Kw = Math.min(Kw, vw), ow = Math.max(ow, vw)
          } else Kw = fd(ww, Kw, !1), ow = fd(ww, ow, !0);
          return Kw == ow ? {
            range: sw
          } : {
            changes: {
              from: Kw,
              to: ow
            },
            range: vw.k.cursor(Kw, Kw < sw.head ? -1 : 1)
          }
        }));
      return !Kw.changes.empty && (ww.dispatch(sw.update(Kw, {
        scrollIntoView: !0,
        userEvent: xw,
        effects: "delete.selection" == xw ? Ow.g.announce.of(sw.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function fd(ww, dw, xw) {
      if (ww instanceof Ow.g)
        for (let sw of ww.state.facet(Ow.g.atomicRanges).map((dw => dw(ww)))) sw.between(dw, dw, ((ww, sw) => {
          ww < dw && sw > dw && (dw = xw ? sw : ww)
        }));
      return dw
    }
    const Jd = (ww, dw, xw) => Ed(ww, (sw => {
        let Kw, ow, Ow = sw.from,
          {
            state: Sw
          } = ww,
          Cw = Sw.doc.lineAt(Ow);
        if (xw && !dw && Ow > Cw.from && Ow < Cw.from + 200 && !/[^ \t]/.test(Kw = Cw.text.slice(0, Ow - Cw.from))) {
          if ("\t" == Kw[Kw.length - 1]) return Ow - 1;
          let ww = (0, vw.T)(Kw, Sw.tabSize) % (0, Ww.S)(Sw) || (0, Ww.S)(Sw);
          for (let dw = 0; dw < ww && " " == Kw[Kw.length - 1 - dw]; dw++) Ow--;
          ow = Ow
        } else ow = (0, vw.V)(Cw.text, Ow - Cw.from, dw, dw) + Cw.from, ow == Ow && Cw.number != (dw ? Sw.doc.lines : 1) ? ow += dw ? 1 : -1 : !dw && /[\ufe00-\ufe0f]/.test(Cw.text.slice(ow - Cw.from, Ow - Cw.from)) && (ow = (0, vw.V)(Cw.text, ow - Cw.from, !1, !1) + Cw.from);
        return ow
      })),
      pd = ww => Jd(ww, !1, !0),
      Td = ww => Jd(ww, !0, !1),
      Ud = (ww, dw) => Ed(ww, (xw => {
        let sw = xw.head,
          {
            state: Kw
          } = ww,
          ow = Kw.doc.lineAt(sw),
          Ow = Kw.charCategorizer(sw);
        for (let ww = null;;) {
          if (sw == (dw ? ow.to : ow.from)) {
            sw == xw.head && ow.number != (dw ? Kw.doc.lines : 1) && (sw += dw ? 1 : -1);
            break
          }
          let Ww = (0, vw.V)(ow.text, sw - ow.from, dw) + ow.from,
            Sw = ow.text.slice(Math.min(sw, Ww) - ow.from, Math.max(sw, Ww) - ow.from),
            Cw = Ow(Sw);
          if (null != ww && Cw != ww) break;
          " " == Sw && sw == xw.head || (ww = Cw), sw = Ww
        }
        return sw
      })),
      Ad = ww => Ud(ww, !1);

    function jd(ww) {
      let dw = [],
        xw = -1;
      for (let sw of ww.selection.Fb) {
        let Kw = ww.doc.lineAt(sw.from),
          ow = ww.doc.lineAt(sw.to);
        if (sw.empty || sw.to != ow.from || (ow = ww.doc.lineAt(sw.to - 1)), xw >= Kw.number) {
          let ww = dw[dw.length - 1];
          ww.to = ow.to, ww.Fb.push(sw)
        } else dw.push({
          from: Kw.from,
          to: ow.to,
          Fb: [sw]
        });
        xw = ow.number + 1
      }
      return dw
    }

    function hd(ww, dw, xw) {
      if (ww.readOnly) return !1;
      let sw = [],
        Kw = [];
      for (let ow of jd(ww)) {
        if (xw ? ow.to == ww.doc.length : 0 == ow.from) continue;
        let dw = ww.doc.lineAt(xw ? ow.to + 1 : ow.from - 1),
          Ow = dw.length + 1;
        if (xw) {
          sw.push({
            from: ow.to,
            to: dw.to
          }, {
            from: ow.from,
            insert: dw.text + ww.lineBreak
          });
          for (let dw of ow.Fb) Kw.push(vw.k.range(Math.min(ww.doc.length, dw.anchor + Ow), Math.min(ww.doc.length, dw.head + Ow)))
        } else {
          sw.push({
            from: dw.from,
            to: ow.from
          }, {
            from: ow.to,
            insert: ww.lineBreak + dw.text
          });
          for (let ww of ow.Fb) Kw.push(vw.k.range(ww.anchor - Ow, ww.head - Ow))
        }
      }
      return !!sw.length && (dw(ww.update({
        changes: sw,
        scrollIntoView: !0,
        selection: vw.k.create(Kw, ww.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function qd(ww, dw, xw) {
      if (ww.readOnly) return !1;
      let sw = [];
      for (let ow of jd(ww)) xw ? sw.push({
        from: ow.from,
        insert: ww.doc.slice(ow.from, ow.to) + ww.lineBreak
      }) : sw.push({
        from: ow.to,
        insert: ww.lineBreak + ww.doc.slice(ow.from, ow.to)
      });
      let Kw = ww.changes(sw);
      return dw(ww.update({
        changes: Kw,
        selection: ww.selection.map(Kw, xw ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const ud = rd(!1);

    function rd(ww) {
      return dw => {
        let {
          state: xw,
          dispatch: sw
        } = dw;
        if (xw.readOnly) return !1;
        let Kw = xw.changeByRange((dw => {
          let {
            from: sw,
            to: Kw
          } = dw, ow = xw.doc.lineAt(sw), Ow = !ww && sw == Kw && function(ww, dw) {
            if (/\(\)|\[\]|\{\}/.test(ww.sliceDoc(dw - 1, dw + 1))) return {
              from: dw,
              to: dw
            };
            let xw, sw = (0, Ww.kb)(ww).resolveInner(dw),
              Kw = sw.childBefore(dw),
              ow = sw.childAfter(dw);
            return Kw && ow && Kw.to <= dw && ow.from >= dw && (xw = Kw.type.prop(Sw.g.closedBy)) && xw.indexOf(ow.name) > -1 && ww.doc.lineAt(Kw.to).from == ww.doc.lineAt(ow.from).from && !/\S/.test(ww.sliceDoc(Kw.to, ow.from)) ? {
              from: Kw.to,
              to: ow.from
            } : null
          }(xw, sw);
          ww && (sw = Kw = (Kw <= ow.to ? ow : xw.doc.lineAt(Kw)).to);
          let Cw = new Ww.i(xw, {
              simulateBreak: sw,
              simulateDoubleBreak: !!Ow
            }),
            Hw = (0, Ww.W)(Cw, sw);
          for (null == Hw && (Hw = (0, vw.T)(/^\s*/.exec(xw.doc.lineAt(sw).text)[0], xw.tabSize)); Kw < ow.to && /\s/.test(ow.text[Kw - ow.from]);) Kw++;
          Ow ? ({
            from: sw,
            to: Kw
          } = Ow) : sw > ow.from && sw < ow.from + 100 && !/\S/.test(ow.text.slice(0, sw)) && (sw = ow.from);
          let bw = ["", (0, Ww.$)(xw, Hw)];
          return Ow && bw.push((0, Ww.$)(xw, Cw.lineIndent(ow.from, -1))), {
            changes: {
              from: sw,
              to: Kw,
              insert: vw.H.of(bw)
            },
            range: vw.k.cursor(sw + 1 + bw[1].length)
          }
        }));
        return sw(xw.update(Kw, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function ld(ww, dw) {
      let xw = -1;
      return ww.changeByRange((sw => {
        let Kw = [];
        for (let vw = sw.from; vw <= sw.to;) {
          let ow = ww.doc.lineAt(vw);
          ow.number > xw && (sw.empty || sw.to > ow.from) && (dw(ow, Kw, sw), xw = ow.number), vw = ow.to + 1
        }
        let ow = ww.changes(Kw);
        return {
          changes: Kw,
          range: vw.k.range(ow.mapPos(sw.anchor, 1), ow.mapPos(sw.head, 1))
        }
      }))
    }
    const kd = ww => {
        let {
          state: dw,
          dispatch: xw
        } = ww;
        return !dw.readOnly && (xw(dw.update(ld(dw, ((ww, xw) => {
          xw.push({
            from: ww.from,
            insert: dw.facet(Ww.bb)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      Qd = ww => {
        let {
          state: dw,
          dispatch: xw
        } = ww;
        return !dw.readOnly && (xw(dw.update(ld(dw, ((ww, xw) => {
          let sw = /^\s*/.exec(ww.text)[0];
          if (!sw) return;
          let Kw = (0, vw.T)(sw, dw.tabSize),
            ow = 0,
            Ow = (0, Ww.$)(dw, Math.max(0, Kw - (0, Ww.S)(dw)));
          for (; ow < sw.length && ow < Ow.length && sw.charCodeAt(ow) == Ow.charCodeAt(ow);) ow++;
          xw.push({
            from: ww.from + ow,
            to: ww.from + sw.length,
            insert: Ow.slice(ow)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      Rd = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: ww => zw(ww, (dw => gw(ww.state, dw, !Fw(ww)))),
        shift: ww => Sd(ww, (dw => gw(ww.state, dw, !Fw(ww))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: ww => zw(ww, (dw => gw(ww.state, dw, Fw(ww)))),
        shift: ww => Sd(ww, (dw => gw(ww.state, dw, Fw(ww))))
      }, {
        key: "Alt-ArrowUp",
        run: ww => {
          let {
            state: dw,
            dispatch: xw
          } = ww;
          return hd(dw, xw, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: ww => {
          let {
            state: dw,
            dispatch: xw
          } = ww;
          return qd(dw, xw, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: ww => {
          let {
            state: dw,
            dispatch: xw
          } = ww;
          return hd(dw, xw, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: ww => {
          let {
            state: dw,
            dispatch: xw
          } = ww;
          return qd(dw, xw, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: ww => yd(ww, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: ww => yd(ww, !0)
      }, {
        key: "Escape",
        run: ww => {
          let {
            state: dw,
            dispatch: xw
          } = ww, sw = dw.selection, Kw = null;
          return sw.Fb.length > 1 ? Kw = vw.k.create([sw.main]) : sw.main.empty || (Kw = vw.k.create([vw.k.cursor(sw.main.head)])), !!Kw && (xw(Rw(dw, Kw)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: rd(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: ww => {
          let {
            state: dw,
            dispatch: xw
          } = ww, sw = jd(dw).map((ww => {
            let {
              from: xw,
              to: sw
            } = ww;
            return vw.k.range(xw, Math.min(sw + 1, dw.doc.length))
          }));
          return xw(dw.update({
            selection: vw.k.create(sw),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: ww => {
          let {
            state: dw,
            dispatch: xw
          } = ww, sw = Qw(dw.selection, (ww => {
            let xw = (0, Ww.kb)(dw),
              sw = xw.resolveStack(ww.from, 1);
            if (ww.empty) {
              let dw = xw.resolveStack(ww.from, -1);
              dw.node.from >= sw.node.from && dw.node.to <= sw.node.to && (sw = dw)
            }
            for (let dw = sw; dw; dw = dw.next) {
              let {
                node: xw
              } = dw;
              if ((xw.from < ww.from && xw.to >= ww.to || xw.to > ww.to && xw.from <= ww.from) && dw.next) return vw.k.range(xw.to, xw.from)
            }
            return ww
          }));
          return !sw.eq(dw.selection) && (xw(Rw(dw, sw)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: Qd
      }, {
        key: "Mod-]",
        run: kd
      }, {
        key: "Mod-Alt-\\",
        run: ww => {
          let {
            state: dw,
            dispatch: xw
          } = ww;
          if (dw.readOnly) return !1;
          let sw = Object.create(null),
            Kw = new Ww.i(dw, {
              overrideIndentation: ww => {
                let dw = sw[ww];
                return null == dw ? -1 : dw
              }
            }),
            ow = ld(dw, ((ww, xw, ow) => {
              let vw = (0, Ww.W)(Kw, ww.from);
              if (null == vw) return;
              /\S/.test(ww.text) || (vw = 0);
              let Ow = /^\s*/.exec(ww.text)[0],
                Sw = (0, Ww.$)(dw, vw);
              (Ow != Sw || ow.from < ww.from + Ow.length) && (sw[ww.from] = vw, xw.push({
                from: ww.from,
                to: ww.from + Ow.length,
                insert: Sw
              }))
            }));
          return ow.changes.empty || xw(dw.update(ow, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: ww => {
          if (ww.state.readOnly) return !1;
          let {
            state: dw
          } = ww, xw = dw.changes(jd(dw).map((ww => {
            let {
              from: xw,
              to: sw
            } = ww;
            return xw > 0 ? xw-- : sw < dw.doc.length && sw++, {
              from: xw,
              to: sw
            }
          }))), sw = Qw(dw.selection, (dw => {
            let xw;
            if (ww.lineWrapping) {
              let sw = ww.lineBlockAt(dw.head),
                Kw = ww.coordsAtPos(dw.head, dw.assoc || 1);
              Kw && (xw = sw.bottom + ww.documentTop - Kw.bottom + ww.defaultLineHeight / 2)
            }
            return ww.moveVertically(dw, !0, xw)
          })).map(xw);
          return ww.dispatch({
            changes: xw,
            selection: sw,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: ww => {
          let {
            state: dw,
            dispatch: xw
          } = ww;
          return Wd(dw, xw, !1)
        }
      }, {
        key: "Mod-/",
        run: ww => {
          let {
            state: dw
          } = ww, xw = dw.doc.lineAt(dw.selection.main.from), sw = Dw(ww.state, xw.from);
          return sw.line ? Hw(ww) : !!sw.block && mw(ww)
        }
      }, {
        key: "Alt-A",
        run: bw
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: ww => (ww.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: Zw,
        shift: Hd,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: ww => Bw(ww, !Fw(ww)),
        shift: ww => md(ww, !Fw(ww)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: ww => zw(ww, (dw => Od(ww, dw, !Fw(ww)))),
        shift: ww => Sd(ww, (dw => Od(ww, dw, !Fw(ww)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: Xw,
        shift: bd,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: ww => Bw(ww, Fw(ww)),
        shift: ww => md(ww, Fw(ww)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: ww => zw(ww, (dw => Od(ww, dw, Fw(ww)))),
        shift: ww => Sd(ww, (dw => Od(ww, dw, Fw(ww)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: dd,
        shift: Yd,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: Vd,
        shift: Nd
      }, {
        mac: "Ctrl-ArrowUp",
        run: od,
        shift: Md
      }, {
        key: "ArrowDown",
        run: xd,
        shift: td,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: Id,
        shift: Pd
      }, {
        mac: "Ctrl-ArrowDown",
        run: vd,
        shift: nd
      }, {
        key: "PageUp",
        run: od,
        shift: Md
      }, {
        key: "PageDown",
        run: vd,
        shift: nd
      }, {
        key: "Home",
        run: ww => zw(ww, (dw => Od(ww, dw, !1))),
        shift: ww => Sd(ww, (dw => Od(ww, dw, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: Vd,
        shift: Nd
      }, {
        key: "End",
        run: ww => zw(ww, (dw => Od(ww, dw, !0))),
        shift: ww => Sd(ww, (dw => Od(ww, dw, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: Id,
        shift: Pd
      }, {
        key: "Enter",
        run: ud,
        shift: ud
      }, {
        key: "Mod-a",
        run: ww => {
          let {
            state: dw,
            dispatch: xw
          } = ww;
          return xw(dw.update({
            selection: {
              anchor: 0,
              head: dw.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: pd,
        shift: pd,
        preventDefault: !0
      }, {
        key: "Delete",
        run: Td,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: Ad,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: ww => Ud(ww, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: ww => Ed(ww, (dw => {
          let xw = ww.moveToLineBoundary(dw, !1).head;
          return dw.head > xw ? xw : Math.max(0, dw.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: ww => Ed(ww, (dw => {
          let xw = ww.moveToLineBoundary(dw, !0).head;
          return dw.head < xw ? xw : Math.min(ww.state.doc.length, dw.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: Zw,
        shift: Hd,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: Xw,
        shift: bd
      }, {
        key: "Ctrl-p",
        run: dd,
        shift: Yd
      }, {
        key: "Ctrl-n",
        run: xd,
        shift: td
      }, {
        key: "Ctrl-a",
        run: ww => zw(ww, (dw => vw.k.cursor(ww.lineBlockAt(dw.head).from, 1))),
        shift: ww => Sd(ww, (dw => vw.k.cursor(ww.lineBlockAt(dw.head).from)))
      }, {
        key: "Ctrl-e",
        run: ww => zw(ww, (dw => vw.k.cursor(ww.lineBlockAt(dw.head).to, -1))),
        shift: ww => Sd(ww, (dw => vw.k.cursor(ww.lineBlockAt(dw.head).to)))
      }, {
        key: "Ctrl-d",
        run: Td
      }, {
        key: "Ctrl-h",
        run: pd
      }, {
        key: "Ctrl-k",
        run: ww => Ed(ww, (dw => {
          let xw = ww.lineBlockAt(dw.head).to;
          return dw.head < xw ? xw : Math.min(ww.state.doc.length, dw.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: Ad
      }, {
        key: "Ctrl-o",
        run: ww => {
          let {
            state: dw,
            dispatch: xw
          } = ww;
          if (dw.readOnly) return !1;
          let sw = dw.changeByRange((ww => ({
            changes: {
              from: ww.from,
              to: ww.to,
              insert: vw.H.of(["", ""])
            },
            range: vw.k.cursor(ww.from)
          })));
          return xw(dw.update(sw, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: ww => {
          let {
            state: dw,
            dispatch: xw
          } = ww;
          if (dw.readOnly) return !1;
          let sw = dw.changeByRange((ww => {
            if (!ww.empty || 0 == ww.from || ww.from == dw.doc.length) return {
              range: ww
            };
            let xw = ww.from,
              sw = dw.doc.lineAt(xw),
              Kw = xw == sw.from ? xw - 1 : (0, vw.V)(sw.text, xw - sw.from, !1) + sw.from,
              ow = xw == sw.to ? xw + 1 : (0, vw.V)(sw.text, xw - sw.from, !0) + sw.from;
            return {
              changes: {
                from: Kw,
                to: ow,
                insert: dw.doc.slice(xw, ow).append(dw.doc.slice(Kw, xw))
              },
              range: vw.k.cursor(ow)
            }
          }));
          return !sw.changes.empty && (xw(dw.update(sw, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: vd
      }].map((ww => ({
        mac: ww.key,
        run: ww.run,
        shift: ww.shift
      }))))),
      zd = {
        key: "Tab",
        run: kd,
        shift: Qd
      };
    var ed = xw(55180),
      Gd = xw(55126),
      Fd = xw(55188),
      Zd = function(ww) {
        void 0 === ww && (ww = {});
        var {
          crosshairCursor: dw = !1
        } = ww, xw = [];
        !1 !== ww.closeBracketsKeymap && (xw = xw.concat(Gd.h)), !1 !== ww.defaultKeymap && (xw = xw.concat(Rd)), !1 !== ww.searchKeymap && (xw = xw.concat(ed.d)), !1 !== ww.historyKeymap && (xw = xw.concat(kw)), !1 !== ww.foldKeymap && (xw = xw.concat(Ww.K)), !1 !== ww.completionKeymap && (xw = xw.concat(Gd.n)), !1 !== ww.lintKeymap && (xw = xw.concat(Fd.b));
        var sw = [];
        return !1 !== ww.lineNumbers && sw.push((0, Ow.V)()), !1 !== ww.highlightActiveLineGutter && sw.push((0, Ow.H)()), !1 !== ww.highlightSpecialChars && sw.push((0, Ow.N)()), !1 !== ww.history && sw.push(function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [Pw, Nw.of(ww), Ow.g.domEventHandlers({
            beforeinput(ww, dw) {
              let xw = "historyUndo" == ww.inputType ? Ew : "historyRedo" == ww.inputType ? fw : null;
              return !!xw && (ww.preventDefault(), xw(dw))
            }
          })]
        }()), !1 !== ww.foldGutter && sw.push((0, Ww.D)()), !1 !== ww.drawSelection && sw.push((0, Ow.s)()), !1 !== ww.dropCursor && sw.push((0, Ow.v)()), !1 !== ww.allowMultipleSelections && sw.push(vw.l.allowMultipleSelections.of(!0)), !1 !== ww.indentOnInput && sw.push((0, Ww.Y)()), !1 !== ww.syntaxHighlighting && sw.push((0, Ww.gb)(Ww.u, {
          fallback: !0
        })), !1 !== ww.bracketMatching && sw.push((0, Ww.m)()), !1 !== ww.closeBrackets && sw.push((0, Gd.j)()), !1 !== ww.autocompletion && sw.push((0, Gd.e)()), !1 !== ww.rectangularSelection && sw.push((0, Ow.bb)()), !1 !== dw && sw.push((0, Ow.q)()), !1 !== ww.highlightActiveLine && sw.push((0, Ow.L)()), !1 !== ww.highlightSelectionMatches && sw.push((0, ed.c)()), ww.tabSize && "number" === typeof ww.tabSize && sw.push(Ww.bb.of(" ".repeat(ww.tabSize))), sw.concat([Ow.U.of(xw.flat())]).filter(Boolean)
      },
      Xd = xw(55160);
    const Bd = "#e5c07b",
      Ld = "#e06c75",
      gd = "#56b6c2",
      wx = "#ffffff",
      dx = "#abb2bf",
      xx = "#7d8799",
      sx = "#61afef",
      Kx = "#98c379",
      ox = "#d19a66",
      vx = "#c678dd",
      Ox = "#21252b",
      Wx = "#2c313a",
      Sx = "#282c34",
      Cx = "#353a42",
      Hx = "#3E4451",
      bx = "#528bff",
      mx = Ow.g.theme({
        "&": {
          color: dx,
          backgroundColor: Sx
        },
        ".cm-content": {
          caretColor: bx
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: bx
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: Hx
        },
        ".cm-panels": {
          backgroundColor: Ox,
          color: dx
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
          backgroundColor: Sx,
          color: xx,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Wx
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Cx
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Cx,
          borderBottomColor: Cx
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Wx,
            color: dx
          }
        }
      }, {
        dark: !0
      }),
      Dx = Ww.e.define([{
        tag: Xd.l.keyword,
        color: vx
      }, {
        tag: [Xd.l.name, Xd.l.deleted, Xd.l.character, Xd.l.propertyName, Xd.l.macroName],
        color: Ld
      }, {
        tag: [Xd.l.function(Xd.l.variableName), Xd.l.labelName],
        color: sx
      }, {
        tag: [Xd.l.color, Xd.l.constant(Xd.l.name), Xd.l.standard(Xd.l.name)],
        color: ox
      }, {
        tag: [Xd.l.definition(Xd.l.name), Xd.l.separator],
        color: dx
      }, {
        tag: [Xd.l.typeName, Xd.l.className, Xd.l.number, Xd.l.changed, Xd.l.annotation, Xd.l.modifier, Xd.l.self, Xd.l.namespace],
        color: Bd
      }, {
        tag: [Xd.l.operator, Xd.l.operatorKeyword, Xd.l.url, Xd.l.escape, Xd.l.regexp, Xd.l.link, Xd.l.special(Xd.l.string)],
        color: gd
      }, {
        tag: [Xd.l.meta, Xd.l.comment],
        color: xx
      }, {
        tag: Xd.l.strong,
        fontWeight: "bold"
      }, {
        tag: Xd.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: Xd.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Xd.l.link,
        color: xx,
        textDecoration: "underline"
      }, {
        tag: Xd.l.heading,
        fontWeight: "bold",
        color: Ld
      }, {
        tag: [Xd.l.atom, Xd.l.bool, Xd.l.special(Xd.l.variableName)],
        color: ox
      }, {
        tag: [Xd.l.processingInstruction, Xd.l.string, Xd.l.inserted],
        color: Kx
      }, {
        tag: Xd.l.invalid,
        color: wx
      }]),
      Yx = [mx, (0, Ww.gb)(Dx)];
    var tx = Ow.g.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class cx {
      constructor(ww, dw) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = dw, this.timeoutMS = dw, this.callbacks.push(ww)
      }
      rb() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var ww = this.callbacks.slice();
          this.callbacks.length = 0, ww.forEach((ww => {
            try {
              ww()
            } catch (dw) {
              console.error("TimeoutLatch callback error:", dw)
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
    class Mx {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(ww) {
        this.latches.add(ww), this.start()
      }
      remove(ww) {
        this.latches.delete(ww), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((ww => {
            ww.rb(), ww.isDone && this.remove(ww)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var nx = null,
      Vx = vw.d.define(),
      Ix = [];

    function Nx(ww) {
      var {
        value: dw,
        selection: xw,
        onChange: sw,
        onStatistics: Kw,
        onCreateEditor: Ww,
        onUpdate: Sw,
        extensions: Cw = Ix,
        autoFocus: Hw,
        theme: bw = "light",
        height: mw = null,
        minHeight: Dw = null,
        maxHeight: Yw = null,
        width: tw = null,
        minWidth: Mw = null,
        maxWidth: nw = null,
        placeholder: Vw = "",
        editable: Iw = !0,
        readOnly: Nw = !1,
        indentWithTab: Pw = !0,
        basicSetup: yw = !0,
        root: Ew,
        initialState: fw
      } = ww, [Jw, pw] = (0, ow.useState)(), [Tw, Uw] = (0, ow.useState)(), [iw, aw] = (0, ow.useState)(), Aw = (0, ow.useState)((() => ({
        current: null
      })))[0], jw = (0, ow.useState)((() => ({
        current: null
      })))[0], hw = Ow.g.theme({
        "&": {
          height: mw,
          minHeight: Dw,
          maxHeight: Yw,
          width: tw,
          minWidth: Mw,
          maxWidth: nw
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), qw = Ow.g.updateListener.of((ww => {
        if (ww.docChanged && "function" === typeof sw && !ww.transactions.some((ww => ww.annotation(Vx)))) {
          Aw.current ? Aw.current.reset() : (Aw.current = new cx((() => {
            if (jw.current) {
              var ww = jw.current;
              jw.current = null, ww()
            }
            Aw.current = null
          }), 200), ("undefined" === typeof window ? new Mx : (nx || (nx = new Mx), nx)).add(Aw.current));
          var dw = ww.state.doc.toString();
          sw(dw, ww)
        }
        Kw && Kw((ww => ({
          line: ww.state.doc.lineAt(ww.state.selection.main.from),
          lineCount: ww.state.doc.lines,
          lineBreak: ww.state.lineBreak,
          length: ww.state.doc.length,
          readOnly: ww.state.readOnly,
          tabSize: ww.state.tabSize,
          selection: ww.state.selection,
          selectionAsSingle: ww.state.selection.asSingle().main,
          Fb: ww.state.selection.Fb,
          selectionCode: ww.state.sliceDoc(ww.state.selection.main.from, ww.state.selection.main.to),
          selections: ww.state.selection.Fb.map((dw => ww.state.sliceDoc(dw.from, dw.to))),
          selectedText: ww.state.selection.Fb.some((ww => !ww.empty))
        }))(ww))
      })), uw = function(ww) {
        void 0 === ww && (ww = {});
        var {
          indentWithTab: dw = !0,
          editable: xw = !0,
          readOnly: sw = !1,
          theme: Kw = "light",
          placeholder: ow = "",
          basicSetup: Ww = !0
        } = ww, Sw = [];
        switch (dw && Sw.unshift(Ow.U.of([zd])), Ww && ("boolean" === typeof Ww ? Sw.unshift(Zd()) : Sw.unshift(Zd(Ww))), ow && Sw.unshift((0, Ow._)(ow)), Kw) {
          case "light":
            Sw.push(tx);
            break;
          case "dark":
            Sw.push(Yx);
            break;
          case "none":
            break;
          default:
            Sw.push(Kw)
        }
        return !1 === xw && Sw.push(Ow.g.editable.of(!1)), sw && Sw.push(vw.l.readOnly.of(!0)), [...Sw]
      }({
        theme: bw,
        editable: Iw,
        readOnly: Nw,
        placeholder: Vw,
        indentWithTab: Pw,
        basicSetup: yw
      }), rw = [qw, hw, ...uw];
      return Sw && "function" === typeof Sw && rw.push(Ow.g.updateListener.of(Sw)), rw = rw.concat(Cw), (0, ow.useLayoutEffect)((() => {
        if (Jw && !iw) {
          var ww = {
              doc: dw,
              selection: xw,
              extensions: rw
            },
            sw = fw ? vw.l.fromJSON(fw.json, ww, fw.fields) : vw.l.create(ww);
          if (aw(sw), !Tw) {
            var Kw = new Ow.g({
              state: sw,
              parent: Jw,
              root: Ew
            });
            Uw(Kw), Ww && Ww(Kw, sw)
          }
        }
        return () => {
          Tw && (aw(void 0), Uw(void 0))
        }
      }), [Jw, iw]), (0, ow.useEffect)((() => {
        ww.container && pw(ww.container)
      }), [ww.container]), (0, ow.useEffect)((() => () => {
        Tw && (Tw.destroy(), Uw(void 0)), Aw.current && (Aw.current.cancel(), Aw.current = null)
      }), [Tw]), (0, ow.useEffect)((() => {
        Hw && Tw && Tw.focus()
      }), [Hw, Tw]), (0, ow.useEffect)((() => {
        Tw && Tw.dispatch({
          effects: vw.B.reconfigure.of(rw)
        })
      }), [bw, Cw, mw, Dw, Yw, tw, Mw, nw, Vw, Iw, Nw, Pw, yw, sw, Sw]), (0, ow.useEffect)((() => {
        if (void 0 !== dw) {
          var ww = Tw ? Tw.state.doc.toString() : "";
          if (Tw && dw !== ww) {
            var xw = () => {
              Tw && dw !== Tw.state.doc.toString() && Tw.dispatch({
                changes: {
                  from: 0,
                  to: Tw.state.doc.toString().length,
                  insert: dw || ""
                },
                annotations: [Vx.of(!0)]
              })
            };
            Aw.current && !Aw.current.isDone ? jw.current = xw : xw()
          }
        }
      }), [dw, Tw]), {
        state: iw,
        setState: aw,
        view: Tw,
        setView: Uw,
        container: Jw,
        setContainer: pw
      }
    }
    var Px = xw(1446),
      yx = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      Ex = (0, ow.forwardRef)(((ww, dw) => {
        var {
          className: xw,
          value: vw = "",
          selection: Ow,
          extensions: Ww = [],
          onChange: Sw,
          onStatistics: Cw,
          onCreateEditor: Hw,
          onUpdate: bw,
          autoFocus: mw,
          theme: Dw = "light",
          height: Yw,
          minHeight: tw,
          maxHeight: Mw,
          width: nw,
          minWidth: Vw,
          maxWidth: Iw,
          basicSetup: Nw,
          placeholder: Pw,
          indentWithTab: yw,
          editable: Ew,
          readOnly: fw,
          root: Jw,
          initialState: pw
        } = ww, Tw = (0, Kw.e)(ww, yx), Uw = (0, ow.useRef)(null), {
          state: iw,
          view: aw,
          container: Aw,
          setContainer: jw
        } = Nx({
          root: Jw,
          value: vw,
          autoFocus: mw,
          theme: Dw,
          height: Yw,
          minHeight: tw,
          maxHeight: Mw,
          width: nw,
          minWidth: Vw,
          maxWidth: Iw,
          basicSetup: Nw,
          placeholder: Pw,
          indentWithTab: yw,
          editable: Ew,
          readOnly: fw,
          selection: Ow,
          onChange: Sw,
          onStatistics: Cw,
          onCreateEditor: Hw,
          onUpdate: bw,
          extensions: Ww,
          initialState: pw
        });
        (0, ow.useImperativeHandle)(dw, (() => ({
          editor: Uw.current,
          state: iw,
          view: aw
        })), [Uw, Aw, iw, aw]);
        var hw = (0, ow.useCallback)((ww => {
          Uw.current = ww, jw(ww)
        }), [jw]);
        if ("string" !== typeof vw) throw new Error("value must be typeof string but got " + typeof vw);
        var qw = "string" === typeof Dw ? "cm-theme-" + Dw : "cm-theme";
        return (0, Px.jsx)("div", (0, sw.b)({
          ref: hw,
          className: qw + (xw ? " " + xw : "")
        }, Tw))
      }));
    Ex.displayName = "CodeMirror";
    const fx = Ex
  },
  55150: (ww, dw, xw) => {
    function sw() {
      var ww = arguments[0];
      "string" == typeof ww && (ww = document.createElement(ww));
      var dw = 1,
        xw = arguments[1];
      if (xw && "object" == typeof xw && null == xw.nodeType && !Array.isArray(xw)) {
        for (var sw in xw)
          if (Object.prototype.hasOwnProperty.call(xw, sw)) {
            var ow = xw[sw];
            "string" == typeof ow ? ww.setAttribute(sw, ow) : null != ow && (ww[sw] = ow)
          } dw++
      }
      for (; dw < arguments.length; dw++) Kw(ww, arguments[dw]);
      return ww
    }

    function Kw(ww, dw) {
      if ("string" == typeof dw) ww.appendChild(document.createTextNode(dw));
      else if (null == dw);
      else if (null != dw.nodeType) ww.appendChild(dw);
      else {
        if (!Array.isArray(dw)) throw new RangeError("Unsupported child node: " + dw);
        for (var xw = 0; xw < dw.length; xw++) Kw(ww, dw[xw])
      }
    }
    xw.d(dw, {
      d: () => sw
    })
  },
  55148: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw
    });
    const sw = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      Kw = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      ow = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class vw {
      constructor(ww, dw) {
        this.rules = [];
        let {
          finish: xw
        } = dw || {};

        function sw(ww) {
          return /^@/.test(ww) ? [ww] : ww.split(/,\s*/)
        }

        function Kw(ww, dw, ow, vw) {
          let Ow = [],
            Ww = /^@(\w+)\b/.exec(ww[0]),
            Sw = Ww && "keyframes" == Ww[1];
          if (Ww && null == dw) return ow.push(ww[0] + ";");
          for (let xw in dw) {
            let vw = dw[xw];
            if (/&/.test(xw)) Kw(xw.split(/,\s*/).map((dw => ww.map((ww => dw.replace(/&/, ww))))).reduce(((ww, dw) => ww.concat(dw))), vw, ow);
            else if (vw && "object" == typeof vw) {
              if (!Ww) throw new RangeError("The value of a property (" + xw + ") should be a primitive value.");
              Kw(sw(xw), vw, Ow, Sw)
            } else null != vw && Ow.push(xw.replace(/_.*/, "").replace(/[A-Z]/g, (ww => "-" + ww.toLowerCase())) + ": " + vw + ";")
          }(Ow.length || Sw) && ow.push((!xw || Ww || vw ? ww : ww.map(xw)).join(", ") + " {" + Ow.join(" ") + "}")
        }
        for (let ow in ww) Kw(sw(ow), ww[ow], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let ww = ow[sw] || 1;
        return ow[sw] = ww + 1, "\u037c" + ww.toString(36)
      }
      static mount(ww, dw, xw) {
        let sw = ww[Kw],
          ow = xw && xw.nonce;
        sw ? ow && sw.setNonce(ow) : sw = new Ww(ww, ow), sw.mount(Array.isArray(dw) ? dw : [dw], ww)
      }
    }
    let Ow = new Map;
    class Ww {
      constructor(ww, dw) {
        let xw = ww.ownerDocument || ww,
          sw = xw.defaultView;
        if (!ww.head && ww.adoptedStyleSheets && sw.CSSStyleSheet) {
          let dw = Ow.get(xw);
          if (dw) return ww[Kw] = dw;
          this.sheet = new sw.CSSStyleSheet, Ow.set(xw, this)
        } else this.styleTag = xw.createElement("style"), dw && this.styleTag.setAttribute("nonce", dw);
        this.modules = [], ww[Kw] = this
      }
      mount(ww, dw) {
        let xw = this.sheet,
          sw = 0,
          Kw = 0;
        for (let ow = 0; ow < ww.length; ow++) {
          let dw = ww[ow],
            vw = this.modules.indexOf(dw);
          if (vw < Kw && vw > -1 && (this.modules.splice(vw, 1), Kw--, vw = -1), -1 == vw) {
            if (this.modules.splice(Kw++, 0, dw), xw)
              for (let ww = 0; ww < dw.rules.length; ww++) xw.insertRule(dw.rules[ww], sw++)
          } else {
            for (; Kw < vw;) sw += this.modules[Kw++].rules.length;
            sw += dw.rules.length, Kw++
          }
        }
        if (xw) dw.adoptedStyleSheets.indexOf(this.sheet) < 0 && (dw.adoptedStyleSheets = [this.sheet, ...dw.adoptedStyleSheets]);
        else {
          let ww = "";
          for (let dw = 0; dw < this.modules.length; dw++) ww += this.modules[dw].getRules() + "\n";
          this.styleTag.textContent = ww;
          let xw = dw.head || dw;
          this.styleTag.parentNode != xw && xw.insertBefore(this.styleTag, xw.firstChild)
        }
      }
      setNonce(ww) {
        this.styleTag && this.styleTag.getAttribute("nonce") != ww && this.styleTag.setAttribute("nonce", ww)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);