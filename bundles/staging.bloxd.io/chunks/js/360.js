export const id = 360;
export const ids = [360];
export const modules = {
  54751: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => su,
      e: () => Hi,
      ChangeSet: () => Ei,
      h: () => Vu,
      k: () => xi,
      n: () => Nu,
      q: () => Mi,
      r: () => Vi,
      s: () => mu,
      y: () => au,
      w: () => Au,
      z: () => Ku,
      D: () => Tu,
      G: () => iu,
      J: () => Xi,
      M: () => qu,
      P: () => ri,
      T: () => ji,
      X: () => yu,
      _: () => UU,
      $: () => gi,
      cb: () => eU,
      eb: () => ki
    });
    let ei = [],
      Ri = [];

    function Wi(ii) {
      if (ii < 768) return !1;
      for (let ui = 0, Ui = ei.length;;) {
        let Wi = ui + Ui >> 1;
        if (ii < ei[Wi]) Ui = Wi;
        else {
          if (!(ii >= Ri[Wi])) return !0;
          ui = Wi + 1
        }
        if (ui == Ui) return !1
      }
    }

    function mi(ii) {
      return ii >= 127462 && ii <= 127487
    }(() => {
      let ii = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((ii => ii ? parseInt(ii, 36) : 1));
      for (let ui = 0, Ui = 0; ui < ii.length; ui++)(ui % 2 ? Ri : ei).push(Ui += ii[ui])
    })();
    const li = 8205;

    function Gi(ii, ui) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Ii : vi)(ii, ui, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Ii(ii, ui, Ui) {
      if (ui == ii.length) return ui;
      ui && Pi(ii.charCodeAt(ui)) && Di(ii.charCodeAt(ui - 1)) && ui--;
      let ei = Si(ii, ui);
      for (ui += Zi(ei); ui < ii.length;) {
        let Ri = Si(ii, ui);
        if (ei == li || Ri == li || Ui && Wi(Ri)) ui += Zi(Ri), ei = Ri;
        else {
          if (!mi(Ri)) break;
          {
            let Ui = 0,
              ei = ui - 2;
            for (; ei >= 0 && mi(Si(ii, ei));) Ui++, ei -= 2;
            if (Ui % 2 == 0) break;
            ui += 2
          }
        }
      }
      return ui
    }

    function vi(ii, ui, Ui) {
      for (; ui > 0;) {
        let ei = Ii(ii, ui - 2, Ui);
        if (ei < ui) return ei;
        ui--
      }
      return 0
    }

    function Si(ii, ui) {
      let Ui = ii.charCodeAt(ui);
      if (!Di(Ui) || ui + 1 == ii.length) return Ui;
      let ei = ii.charCodeAt(ui + 1);
      return Pi(ei) ? ei - 56320 + (Ui - 55296 << 10) + 65536 : Ui
    }

    function Pi(ii) {
      return ii >= 56320 && ii < 57344
    }

    function Di(ii) {
      return ii >= 55296 && ii < 56320
    }

    function Zi(ii) {
      return ii < 65536 ? 1 : 2
    }
    class Xi {
      lineAt(ii) {
        if (ii < 0 || ii > this.length) throw new RangeError(`Invalid position ${ii} in document of length ${this.length}`);
        return this.lineInner(ii, !1, 1, 0)
      }
      line(ii) {
        if (ii < 1 || ii > this.lines) throw new RangeError(`Invalid line number ${ii} in ${this.lines}-line document`);
        return this.lineInner(ii, !0, 1, 0)
      }
      replace(ii, ui, Ui) {
        [ii, ui] = qi(this, ii, ui);
        let ei = [];
        return this.decompose(0, ii, ei, 2), Ui.length && Ui.decompose(0, Ui.length, ei, 3), this.decompose(ui, this.length, ei, 1), zi.from(ei, this.length - (ui - ii) + Ui.length)
      }
      append(ii) {
        return this.replace(this.length, this.length, ii)
      }
      slice(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [ii, ui] = qi(this, ii, ui);
        let Ui = [];
        return this.decompose(ii, ui, Ui, 0), zi.from(Ui, ui - ii)
      }
      eq(ii) {
        if (ii == this) return !0;
        if (ii.length != this.length || ii.lines != this.lines) return !1;
        let ui = this.scanIdentical(ii, 1),
          Ui = this.length - this.scanIdentical(ii, -1),
          ei = new si(this),
          Ri = new si(ii);
        for (let Wi = ui, mi = ui;;) {
          if (ei.next(Wi), Ri.next(Wi), Wi = 0, ei.lineBreak != Ri.lineBreak || ei.done != Ri.done || ei.value != Ri.value) return !1;
          if (mi += ei.value.length, ei.done || mi >= Ui) return !0
        }
      }
      iter() {
        return new si(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new Oi(this, ii, ui)
      }
      iterLines(ii, ui) {
        let Ui;
        if (null == ii) Ui = this.iter();
        else {
          null == ui && (ui = this.lines + 1);
          let ei = this.line(ii).from;
          Ui = this.iterRange(ei, Math.max(ei, ui == this.lines + 1 ? this.length : ui <= 1 ? 0 : this.line(ui - 1).to))
        }
        return new ti(Ui)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let ii = [];
        return this.flatten(ii), ii
      }
      constructor() {}
      static of (ii) {
        if (0 == ii.length) throw new RangeError("A document must have at least one line");
        return 1 != ii.length || ii[0] ? ii.length <= 32 ? new Qi(ii) : zi.from(Qi.split(ii, [])) : Xi.empty
      }
    }
    class Qi extends Xi {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ii) {
          let ui = -1;
          for (let Ui of ii) ui += Ui.length + 1;
          return ui
        }(ii);
        super(), this.text = ii, this.length = ui
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(ii, ui, Ui, ei) {
        for (let Ri = 0;; Ri++) {
          let Wi = this.text[Ri],
            mi = ei + Wi.length;
          if ((ui ? Ui : mi) >= ii) return new Ti(ei, mi, Ui, Wi);
          ei = mi + 1, Ui++
        }
      }
      decompose(ii, ui, Ui, ei) {
        let Ri = ii <= 0 && ui >= this.length ? this : new Qi(di(this.text, ii, ui), Math.min(ui, this.length) - Math.max(0, ii));
        if (1 & ei) {
          let ii = Ui.pop(),
            ui = Yi(Ri.text, ii.text.slice(), 0, Ri.length);
          if (ui.length <= 32) Ui.push(new Qi(ui, ii.length + Ri.length));
          else {
            let ii = ui.length >> 1;
            Ui.push(new Qi(ui.slice(0, ii)), new Qi(ui.slice(ii)))
          }
        } else Ui.push(Ri)
      }
      replace(ii, ui, Ui) {
        if (!(Ui instanceof Qi)) return super.replace(ii, ui, Ui);
        [ii, ui] = qi(this, ii, ui);
        let ei = Yi(this.text, Yi(Ui.text, di(this.text, 0, ii)), ui),
          Ri = this.length + Ui.length - (ui - ii);
        return ei.length <= 32 ? new Qi(ei, Ri) : zi.from(Qi.split(ei, []), Ri)
      }
      sliceString(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ii, ui] = qi(this, ii, ui);
        let ei = "";
        for (let Ri = 0, Wi = 0; Ri <= ui && Wi < this.text.length; Wi++) {
          let mi = this.text[Wi],
            li = Ri + mi.length;
          Ri > ii && Wi && (ei += Ui), ii < li && ui > Ri && (ei += mi.slice(Math.max(0, ii - Ri), ui - Ri)), Ri = li + 1
        }
        return ei
      }
      flatten(ii) {
        for (let ui of this.text) ii.push(ui)
      }
      scanIdentical() {
        return 0
      }
      static split(ii, ui) {
        let Ui = [],
          ei = -1;
        for (let Ri of ii) Ui.push(Ri), ei += Ri.length + 1, 32 == Ui.length && (ui.push(new Qi(Ui, ei)), Ui = [], ei = -1);
        return ei > -1 && ui.push(new Qi(Ui, ei)), ui
      }
    }
    class zi extends Xi {
      constructor(ii, ui) {
        super(), this.children = ii, this.length = ui, this.lines = 0;
        for (let Ui of ii) this.lines += Ui.lines
      }
      lineInner(ii, ui, Ui, ei) {
        for (let Ri = 0;; Ri++) {
          let Wi = this.children[Ri],
            mi = ei + Wi.length,
            li = Ui + Wi.lines - 1;
          if ((ui ? li : mi) >= ii) return Wi.lineInner(ii, ui, Ui, ei);
          ei = mi + 1, Ui = li + 1
        }
      }
      decompose(ii, ui, Ui, ei) {
        for (let Ri = 0, Wi = 0; Wi <= ui && Ri < this.children.length; Ri++) {
          let mi = this.children[Ri],
            li = Wi + mi.length;
          if (ii <= li && ui >= Wi) {
            let Ri = ei & ((Wi <= ii ? 1 : 0) | (li >= ui ? 2 : 0));
            Wi >= ii && li <= ui && !Ri ? Ui.push(mi) : mi.decompose(ii - Wi, ui - Wi, Ui, Ri)
          }
          Wi = li + 1
        }
      }
      replace(ii, ui, Ui) {
        if ([ii, ui] = qi(this, ii, ui), Ui.lines < this.lines)
          for (let ei = 0, Ri = 0; ei < this.children.length; ei++) {
            let Wi = this.children[ei],
              mi = Ri + Wi.length;
            if (ii >= Ri && ui <= mi) {
              let li = Wi.replace(ii - Ri, ui - Ri, Ui),
                Gi = this.lines - Wi.lines + li.lines;
              if (li.lines < Gi >> 4 && li.lines > Gi >> 6) {
                let Ri = this.children.slice();
                return Ri[ei] = li, new zi(Ri, this.length - (ui - ii) + Ui.length)
              }
              return super.replace(Ri, mi, li)
            }
            Ri = mi + 1
          }
        return super.replace(ii, ui, Ui)
      }
      sliceString(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ii, ui] = qi(this, ii, ui);
        let ei = "";
        for (let Ri = 0, Wi = 0; Ri < this.children.length && Wi <= ui; Ri++) {
          let mi = this.children[Ri],
            li = Wi + mi.length;
          Wi > ii && Ri && (ei += Ui), ii < li && ui > Wi && (ei += mi.sliceString(ii - Wi, ui - Wi, Ui)), Wi = li + 1
        }
        return ei
      }
      flatten(ii) {
        for (let ui of this.children) ui.flatten(ii)
      }
      scanIdentical(ii, ui) {
        if (!(ii instanceof zi)) return 0;
        let Ui = 0,
          [ei, Ri, Wi, mi] = ui > 0 ? [0, 0, this.children.length, ii.children.length] : [this.children.length - 1, ii.children.length - 1, -1, -1];
        for (;; ei += ui, Ri += ui) {
          if (ei == Wi || Ri == mi) return Ui;
          let li = this.children[ei],
            Gi = ii.children[Ri];
          if (li != Gi) return Ui + li.scanIdentical(Gi, ui);
          Ui += li.length + 1
        }
      }
      static from(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii.reduce(((ii, ui) => ii + ui.length + 1), -1),
          Ui = 0;
        for (let Pi of ii) Ui += Pi.lines;
        if (Ui < 32) {
          let Ui = [];
          for (let ui of ii) ui.flatten(Ui);
          return new Qi(Ui, ui)
        }
        let ei = Math.max(32, Ui >> 5),
          Ri = ei << 1,
          Wi = ei >> 1,
          mi = [],
          li = 0,
          Gi = -1,
          Ii = [];

        function vi(ii) {
          let ui;
          if (ii.lines > Ri && ii instanceof zi)
            for (let Ui of ii.children) vi(Ui);
          else ii.lines > Wi && (li > Wi || !li) ? (Si(), mi.push(ii)) : ii instanceof Qi && li && (ui = Ii[Ii.length - 1]) instanceof Qi && ii.lines + ui.lines <= 32 ? (li += ii.lines, Gi += ii.length + 1, Ii[Ii.length - 1] = new Qi(ui.text.concat(ii.text), ui.length + 1 + ii.length)) : (li + ii.lines > ei && Si(), li += ii.lines, Gi += ii.length + 1, Ii.push(ii))
        }

        function Si() {
          0 != li && (mi.push(1 == Ii.length ? Ii[0] : zi.from(Ii, Gi)), Gi = -1, li = Ii.length = 0)
        }
        for (let Pi of ii) vi(Pi);
        return Si(), 1 == mi.length ? mi[0] : new zi(mi, ui)
      }
    }

    function Yi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let Ri = 0, Wi = 0, mi = !0; Wi < ii.length && Ri <= ei; Wi++) {
        let li = ii[Wi],
          Gi = Ri + li.length;
        Gi >= Ui && (Gi > ei && (li = li.slice(0, ei - Ri)), Ri < Ui && (li = li.slice(Ui - Ri)), mi ? (ui[ui.length - 1] += li, mi = !1) : ui.push(li)), Ri = Gi + 1
      }
      return ui
    }

    function di(ii, ui, Ui) {
      return Yi(ii, [""], ui, Ui)
    }
    Xi.empty = new Qi([""], 0);
    class si {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = ui, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [ii], this.offsets = [ui > 0 ? 1 : (ii instanceof Qi ? ii.text.length : ii.children.length) << 1]
      }
      nextInner(ii, ui) {
        for (this.done = this.lineBreak = !1;;) {
          let Ui = this.nodes.length - 1,
            ei = this.nodes[Ui],
            Ri = this.offsets[Ui],
            Wi = Ri >> 1,
            mi = ei instanceof Qi ? ei.text.length : ei.children.length;
          if (Wi == (ui > 0 ? mi : 0)) {
            if (0 == Ui) return this.done = !0, this.value = "", this;
            ui > 0 && this.offsets[Ui - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & Ri) == (ui > 0 ? 0 : 1)) {
            if (this.offsets[Ui] += ui, 0 == ii) return this.lineBreak = !0, this.value = "\n", this;
            ii--
          } else if (ei instanceof Qi) {
            let Ri = ei.text[Wi + (ui < 0 ? -1 : 0)];
            if (this.offsets[Ui] += ui, Ri.length > Math.max(0, ii)) return this.value = 0 == ii ? Ri : ui > 0 ? Ri.slice(ii) : Ri.slice(0, Ri.length - ii), this;
            ii -= Ri.length
          } else {
            let Ri = ei.children[Wi + (ui < 0 ? -1 : 0)];
            ii > Ri.length ? (ii -= Ri.length, this.offsets[Ui] += ui) : (ui < 0 && this.offsets[Ui]--, this.nodes.push(Ri), this.offsets.push(ui > 0 ? 1 : (Ri instanceof Qi ? Ri.text.length : Ri.children.length) << 1))
          }
        }
      }
      next() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ii < 0 && (this.nextInner(-ii, -this.dir), ii = this.value.length), this.nextInner(ii, this.dir)
      }
    }
    class Oi {
      constructor(ii, ui, Ui) {
        this.value = "", this.done = !1, this.cursor = new si(ii, ui > Ui ? -1 : 1), this.pos = ui > Ui ? ii.length : 0, this.from = Math.min(ui, Ui), this.to = Math.max(ui, Ui)
      }
      nextInner(ii, ui) {
        if (ui < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        ii += Math.max(0, ui < 0 ? this.pos - this.to : this.from - this.pos);
        let Ui = ui < 0 ? this.pos - this.from : this.to - this.pos;
        ii > Ui && (ii = Ui), Ui -= ii;
        let {
          value: ei
        } = this.cursor.next(ii);
        return this.pos += (ei.length + ii) * ui, this.value = ei.length <= Ui ? ei : ui < 0 ? ei.slice(ei.length - Ui) : ei.slice(0, Ui), this.done = !this.value, this
      }
      next() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ii < 0 ? ii = Math.max(ii, this.from - this.pos) : ii > 0 && (ii = Math.min(ii, this.to - this.pos)), this.nextInner(ii, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class ti {
      constructor(ii) {
        this.inner = ii, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: ui,
            lineBreak: Ui,
            value: ei
          } = this.inner.next(ii);
        return ui && this.afterBreak ? (this.value = "", this.afterBreak = !1) : ui ? (this.done = !0, this.value = "") : Ui ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = ei, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (Xi.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, si.prototype[Symbol.iterator] = Oi.prototype[Symbol.iterator] = ti.prototype[Symbol.iterator] = function() {
      return this
    });
    class Ti {
      constructor(ii, ui, Ui, ei) {
        this.from = ii, this.to = ui, this.number = Ui, this.text = ei
      }
      get length() {
        return this.to - this.from
      }
    }

    function qi(ii, ui, Ui) {
      return [ui = Math.max(0, Math.min(ii.length, ui)), Math.max(ui, Math.min(ii.length, Ui))]
    }

    function gi(ii, ui) {
      return Gi(ii, ui, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function ri(ii, ui) {
      let Ui = ii.charCodeAt(ui);
      if (!((ei = Ui) >= 55296 && ei < 56320) || ui + 1 == ii.length) return Ui;
      var ei;
      let Ri = ii.charCodeAt(ui + 1);
      return function(ii) {
        return ii >= 56320 && ii < 57344
      }(Ri) ? Ri - 56320 + (Ui - 55296 << 10) + 65536 : Ui
    }

    function ki(ii) {
      return ii <= 65535 ? String.fromCharCode(ii) : (ii -= 65536, String.fromCharCode(55296 + (ii >> 10), 56320 + (1023 & ii)))
    }

    function ji(ii) {
      return ii < 65536 ? 1 : 2
    }
    const ni = /\r\n?|\n/;
    var Vi = function(ii) {
      return ii[ii.Simple = 0] = "Simple", ii[ii.TrackDel = 1] = "TrackDel", ii[ii.TrackBefore = 2] = "TrackBefore", ii[ii.TrackAfter = 3] = "TrackAfter", ii
    }(Vi || (Vi = {}));
    class Hi {
      constructor(ii) {
        this.sections = ii
      }
      get length() {
        let ii = 0;
        for (let ui = 0; ui < this.sections.length; ui += 2) ii += this.sections[ui];
        return ii
      }
      get newLength() {
        let ii = 0;
        for (let ui = 0; ui < this.sections.length; ui += 2) {
          let Ui = this.sections[ui + 1];
          ii += Ui < 0 ? this.sections[ui] : Ui
        }
        return ii
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(ii) {
        for (let ui = 0, Ui = 0, ei = 0; ui < this.sections.length;) {
          let Ri = this.sections[ui++],
            Wi = this.sections[ui++];
          Wi < 0 ? (ii(Ui, ei, Ri), ei += Ri) : ei += Wi, Ui += Ri
        }
      }
      iterChangedRanges(ii) {
        yi(this, ii, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let ii = [];
        for (let ui = 0; ui < this.sections.length;) {
          let Ui = this.sections[ui++],
            ei = this.sections[ui++];
          ei < 0 ? ii.push(Ui, ei) : ii.push(ei, Ui)
        }
        return new Hi(ii)
      }
      composeDesc(ii) {
        return this.empty ? ii : ii.empty ? this : ci(this, ii)
      }
      mapDesc(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ii.empty ? this : Ki(this, ii, ui)
      }
      mapPos(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vi.Simple,
          ei = 0,
          Ri = 0;
        for (let Wi = 0; Wi < this.sections.length;) {
          let mi = this.sections[Wi++],
            li = this.sections[Wi++],
            Gi = ei + mi;
          if (li < 0) {
            if (Gi > ii) return Ri + (ii - ei);
            Ri += mi
          } else {
            if (Ui != Vi.Simple && Gi >= ii && (Ui == Vi.TrackDel && ei < ii && Gi > ii || Ui == Vi.TrackBefore && ei < ii || Ui == Vi.TrackAfter && Gi > ii)) return null;
            if (Gi > ii || Gi == ii && ui < 0 && !mi) return ii == ei || ui < 0 ? Ri : Ri + li;
            Ri += li
          }
          ei = Gi
        }
        if (ii > ei) throw new RangeError(`Position ${ii} is out of range for changeset of length ${ei}`);
        return Ri
      }
      touchesRange(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii;
        for (let Ui = 0, ei = 0; Ui < this.sections.length && ei <= ui;) {
          let Ri = ei + this.sections[Ui++];
          if (this.sections[Ui++] >= 0 && ei <= ui && Ri >= ii) return !(ei < ii && Ri > ui) || "cover";
          ei = Ri
        }
        return !1
      }
      toString() {
        let ii = "";
        for (let ui = 0; ui < this.sections.length;) {
          let Ui = this.sections[ui++],
            ei = this.sections[ui++];
          ii += (ii ? " " : "") + Ui + (ei >= 0 ? ":" + ei : "")
        }
        return ii
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(ii) {
        if (!Array.isArray(ii) || ii.length % 2 || ii.some((ii => "number" != typeof ii))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new Hi(ii)
      }
      static create(ii) {
        return new Hi(ii)
      }
    }
    class Ei extends Hi {
      constructor(ii, ui) {
        super(ii), this.inserted = ui
      }
      apply(ii) {
        if (this.length != ii.length) throw new RangeError("Applying change set to a document with the wrong length");
        return yi(this, ((ui, Ui, ei, Ri, Wi) => ii = ii.replace(ei, ei + (Ui - ui), Wi)), !1), ii
      }
      mapDesc(ii) {
        return Ki(this, ii, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(ii) {
        let ui = this.sections.slice(),
          Ui = [];
        for (let ei = 0, Ri = 0; ei < ui.length; ei += 2) {
          let Wi = ui[ei],
            mi = ui[ei + 1];
          if (mi >= 0) {
            ui[ei] = mi, ui[ei + 1] = Wi;
            let li = ei >> 1;
            for (; Ui.length < li;) Ui.push(Xi.empty);
            Ui.push(Wi ? ii.slice(Ri, Ri + Wi) : Xi.empty)
          }
          Ri += Wi
        }
        return new Ei(ui, Ui)
      }
      compose(ii) {
        return this.empty ? ii : ii.empty ? this : ci(this, ii, !0)
      }
      map(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ii.empty ? this : Ki(this, ii, ui, !0)
      }
      iterChanges(ii) {
        yi(this, ii, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return Hi.create(this.sections)
      }
      filter(ii) {
        let ui = [],
          Ui = [],
          ei = [],
          Ri = new oi(this);
        ii: for (let Wi = 0, mi = 0;;) {
          let li = Wi == ii.length ? 1e9 : ii[Wi++];
          for (; mi < li || mi == li && 0 == Ri.len;) {
            if (Ri.done) break ii;
            let ii = Math.min(Ri.len, li - mi);
            fi(ei, ii, -1);
            let Wi = -1 == Ri.ins ? -1 : 0 == Ri.off ? Ri.ins : 0;
            fi(ui, ii, Wi), Wi > 0 && Ni(Ui, ui, Ri.text), Ri.forward(ii), mi += ii
          }
          let Gi = ii[Wi++];
          for (; mi < Gi;) {
            if (Ri.done) break ii;
            let ii = Math.min(Ri.len, Gi - mi);
            fi(ui, ii, -1), fi(ei, ii, -1 == Ri.ins ? -1 : 0 == Ri.off ? Ri.ins : 0), Ri.forward(ii), mi += ii
          }
        }
        return {
          changes: new Ei(ui, Ui),
          filtered: Hi.create(ei)
        }
      }
      toJSON() {
        let ii = [];
        for (let ui = 0; ui < this.sections.length; ui += 2) {
          let Ui = this.sections[ui],
            ei = this.sections[ui + 1];
          ei < 0 ? ii.push(Ui) : 0 == ei ? ii.push([Ui]) : ii.push([Ui].concat(this.inserted[ui >> 1].toJSON()))
        }
        return ii
      }
      static of (ii, ui, Ui) {
        let ei = [],
          Ri = [],
          Wi = 0,
          mi = null;

        function li() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !ei.length) return;
          Wi < ui && fi(ei, ui - Wi, -1);
          let ii = new Ei(ei, Ri);
          mi = mi ? mi.compose(ii.map(mi)) : ii, ei = [], Ri = [], Wi = 0
        }
        return function ii(Gi) {
          if (Array.isArray(Gi))
            for (let ui of Gi) ii(ui);
          else if (Gi instanceof Ei) {
            if (Gi.length != ui) throw new RangeError(`Mismatched change set length (got ${Gi.length}, expected ${ui})`);
            li(), mi = mi ? mi.compose(Gi.map(mi)) : Gi
          } else {
            let {
              from: ii,
              to: mi = ii,
              insert: Ii
            } = Gi;
            if (ii > mi || ii < 0 || mi > ui) throw new RangeError(`Invalid change range ${ii} to ${mi} (in doc of length ${ui})`);
            let vi = Ii ? "string" == typeof Ii ? Xi.of(Ii.split(Ui || ni)) : Ii : Xi.empty,
              Si = vi.length;
            if (ii == mi && 0 == Si) return;
            ii < Wi && li(), ii > Wi && fi(ei, ii - Wi, -1), fi(ei, mi - ii, Si), Ni(Ri, ei, vi), Wi = mi
          }
        }(ii), li(!mi), mi
      }
      static empty(ii) {
        return new Ei(ii ? [ii, -1] : [], [])
      }
      static fromJSON(ii) {
        if (!Array.isArray(ii)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let ui = [],
          Ui = [];
        for (let ei = 0; ei < ii.length; ei++) {
          let Ri = ii[ei];
          if ("number" == typeof Ri) ui.push(Ri, -1);
          else {
            if (!Array.isArray(Ri) || "number" != typeof Ri[0] || Ri.some(((ii, ui) => ui && "string" != typeof ii))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == Ri.length) ui.push(Ri[0], 0);
            else {
              for (; Ui.length < ei;) Ui.push(Xi.empty);
              Ui[ei] = Xi.of(Ri.slice(1)), ui.push(Ri[0], Ui[ei].length)
            }
          }
        }
        return new Ei(ui, Ui)
      }
      static createSet(ii, ui) {
        return new Ei(ii, ui)
      }
    }

    function fi(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == ui && Ui <= 0) return;
      let Ri = ii.length - 2;
      Ri >= 0 && Ui <= 0 && Ui == ii[Ri + 1] ? ii[Ri] += ui : Ri >= 0 && 0 == ui && 0 == ii[Ri] ? ii[Ri + 1] += Ui : ei ? (ii[Ri] += ui, ii[Ri + 1] += Ui) : ii.push(ui, Ui)
    }

    function Ni(ii, ui, Ui) {
      if (0 == Ui.length) return;
      let ei = ui.length - 2 >> 1;
      if (ei < ii.length) ii[ii.length - 1] = ii[ii.length - 1].append(Ui);
      else {
        for (; ii.length < ei;) ii.push(Xi.empty);
        ii.push(Ui)
      }
    }

    function yi(ii, ui, Ui) {
      let ei = ii.inserted;
      for (let Ri = 0, Wi = 0, mi = 0; mi < ii.sections.length;) {
        let li = ii.sections[mi++],
          Gi = ii.sections[mi++];
        if (Gi < 0) Ri += li, Wi += li;
        else {
          let Ii = Ri,
            vi = Wi,
            Si = Xi.empty;
          for (; Ii += li, vi += Gi, Gi && ei && (Si = Si.append(ei[mi - 2 >> 1])), !(Ui || mi == ii.sections.length || ii.sections[mi + 1] < 0);) li = ii.sections[mi++], Gi = ii.sections[mi++];
          ui(Ri, Ii, Wi, vi, Si), Ri = Ii, Wi = vi
        }
      }
    }

    function Ki(ii, ui, Ui) {
      let ei = [],
        Ri = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        Wi = new oi(ii),
        mi = new oi(ui),
        li = 0;
      for (let Gi = -1;;) {
        if (++li > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (Wi.done && mi.len || mi.done && Wi.len) throw new Error("Mismatched change set lengths");
        if (-1 == Wi.ins && -1 == mi.ins) {
          let ii = Math.min(Wi.len, mi.len);
          fi(ei, ii, -1), Wi.forward(ii), mi.forward(ii)
        } else if (mi.ins >= 0 && (Wi.ins < 0 || Gi == Wi.i || 0 == Wi.off && (mi.len < Wi.len || mi.len == Wi.len && !Ui))) {
          let ii = mi.len;
          for (fi(ei, mi.ins, -1); ii;) {
            if (++li > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let ui = Math.min(Wi.len, ii);
            Wi.ins >= 0 && Gi < Wi.i && Wi.len <= ui && (fi(ei, 0, Wi.ins), Ri && Ni(Ri, ei, Wi.text), Gi = Wi.i), Wi.forward(ui), ii -= ui
          }
          mi.next()
        } else {
          if (!(Wi.ins >= 0)) {
            if (Wi.done && mi.done) return Ri ? Ei.createSet(ei, Ri) : Hi.create(ei);
            throw new Error("Mismatched change set lengths")
          } {
            let ii = 0,
              ui = Wi.len;
            for (; ui;) {
              if (++li > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == mi.ins) {
                let Ui = Math.min(ui, mi.len);
                ii += Ui, ui -= Ui, mi.forward(Ui)
              } else {
                if (!(0 == mi.ins && mi.len < ui)) break;
                ui -= mi.len, mi.next()
              }
            }
            fi(ei, ii, Gi < Wi.i ? Wi.ins : 0), Ri && Gi < Wi.i && Ni(Ri, ei, Wi.text), Gi = Wi.i, Wi.forward(Wi.len - ui)
          }
        }
      }
    }

    function ci(ii, ui) {
      let Ui = [],
        ei = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        Ri = new oi(ii),
        Wi = new oi(ui),
        mi = 0;
      for (let li = !1;;) {
        if (++mi > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (Ri.done && Wi.done) return ei ? Ei.createSet(Ui, ei) : Hi.create(Ui);
        if (0 == Ri.ins) fi(Ui, Ri.len, 0, li), Ri.next();
        else if (0 != Wi.len || Wi.done) {
          if (Ri.done || Wi.done) throw new Error("Mismatched change set lengths");
          {
            let ii = Math.min(Ri.len2, Wi.len),
              ui = Ui.length;
            if (-1 == Ri.ins) {
              let ui = -1 == Wi.ins ? -1 : Wi.off ? 0 : Wi.ins;
              fi(Ui, ii, ui, li), ei && ui && Ni(ei, Ui, Wi.text)
            } else - 1 == Wi.ins ? (fi(Ui, Ri.off ? 0 : Ri.len, ii, li), ei && Ni(ei, Ui, Ri.textBit(ii))) : (fi(Ui, Ri.off ? 0 : Ri.len, Wi.off ? 0 : Wi.ins, li), ei && !Wi.off && Ni(ei, Ui, Wi.text));
            li = (Ri.ins > ii || Wi.ins >= 0 && Wi.len > ii) && (li || Ui.length > ui), Ri.forward2(ii), Wi.forward(ii)
          }
        } else fi(Ui, 0, Wi.ins, li), ei && Ni(ei, Ui, Wi.text), Wi.next()
      }
    }
    class oi {
      constructor(ii) {
        this.set = ii, this.i = 0, this.next()
      }
      next() {
        let {
          sections: ii
        } = this.set;
        this.i < ii.length ? (this.len = ii[this.i++], this.ins = ii[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: ii
        } = this.set, ui = this.i - 2 >> 1;
        return ui >= ii.length ? Xi.empty : ii[ui]
      }
      textBit(ii) {
        let {
          inserted: ui
        } = this.set, Ui = this.i - 2 >> 1;
        return Ui >= ui.length && !ii ? Xi.empty : ui[Ui].slice(this.off, null == ii ? void 0 : this.off + ii)
      }
      forward(ii) {
        ii == this.len ? this.next() : (this.len -= ii, this.off += ii)
      }
      forward2(ii) {
        -1 == this.ins ? this.forward(ii) : ii == this.ins ? this.next() : (this.ins -= ii, this.off += ii)
      }
    }
    class Fi {
      constructor(ii, ui, Ui) {
        this.from = ii, this.to = ui, this.flags = Ui
      }
      get anchor() {
        return 32 & this.flags ? this.to : this.from
      }
      get head() {
        return 32 & this.flags ? this.from : this.to
      }
      get empty() {
        return this.from == this.to
      }
      get assoc() {
        return 8 & this.flags ? -1 : 16 & this.flags ? 1 : 0
      }
      get bidiLevel() {
        let ii = 7 & this.flags;
        return 7 == ii ? null : ii
      }
      get goalColumn() {
        let ii = this.flags >> 6;
        return 16777215 == ii ? void 0 : ii
      }
      map(ii) {
        let ui, Ui, ei = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? ui = Ui = ii.mapPos(this.from, ei) : (ui = ii.mapPos(this.from, 1), Ui = ii.mapPos(this.to, -1)), ui == this.from && Ui == this.to ? this : new Fi(ui, Ui, this.flags)
      }
      extend(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (ii <= this.anchor && ui >= this.anchor) return xi.range(ii, ui, void 0, void 0, Ui);
        let ei = Math.abs(ii - this.anchor) > Math.abs(ui - this.anchor) ? ii : ui;
        return xi.range(this.anchor, ei, void 0, void 0, Ui)
      }
      eq(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == ii.anchor && this.head == ii.head && this.goalColumn == ii.goalColumn && (!ui || !this.empty || this.assoc == ii.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(ii) {
        if (!ii || "number" != typeof ii.anchor || "number" != typeof ii.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return xi.range(ii.anchor, ii.head)
      }
      static create(ii, ui, Ui) {
        return new Fi(ii, ui, Ui)
      }
    }
    class xi {
      constructor(ii, ui) {
        this.IP = ii, this.mainIndex = ui
      }
      map(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return ii.empty ? this : xi.create(this.IP.map((Ui => Ui.map(ii, ui))), this.mainIndex)
      }
      eq(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.IP.length != ii.IP.length || this.mainIndex != ii.mainIndex) return !1;
        for (let Ui = 0; Ui < this.IP.length; Ui++)
          if (!this.IP[Ui].eq(ii.IP[Ui], ui)) return !1;
        return !0
      }
      get main() {
        return this.IP[this.mainIndex]
      }
      asSingle() {
        return 1 == this.IP.length ? this : new xi([this.main], 0)
      }
      addRange(ii) {
        let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return xi.create([ii].concat(this.IP), ui ? 0 : this.mainIndex + 1)
      }
      replaceRange(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          Ui = this.IP.slice();
        return Ui[ui] = ii, xi.create(Ui, this.mainIndex)
      }
      toJSON() {
        return {
          IP: this.IP.map((ii => ii.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(ii) {
        if (!ii || !Array.isArray(ii.IP) || "number" != typeof ii.main || ii.main >= ii.IP.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new xi(ii.IP.map((ii => Fi.fromJSON(ii))), ii.main)
      }
      static single(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii;
        return new xi([xi.range(ii, ui)], 0)
      }
      static create(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == ii.length) throw new RangeError("A selection needs at least one range");
        for (let Ui = 0, ei = 0; ei < ii.length; ei++) {
          let Ri = ii[ei];
          if (Ri.empty ? Ri.from <= Ui : Ri.from < Ui) return xi.normalized(ii.slice(), ui);
          Ui = Ri.to
        }
        return new xi(ii, ui)
      }
      static cursor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ui = arguments.length > 2 ? arguments[2] : void 0,
          ei = arguments.length > 3 ? arguments[3] : void 0;
        return Fi.create(ii, ii, (0 == ui ? 0 : ui < 0 ? 8 : 16) | (null == Ui ? 7 : Math.min(6, Ui)) | (null !== ei && void 0 !== ei ? ei : 16777215) << 6)
      }
      static range(ii, ui, Ui, ei, Ri) {
        let Wi = (null !== Ui && void 0 !== Ui ? Ui : 16777215) << 6 | (null == ei ? 7 : Math.min(6, ei));
        return Ri || ii == ui || (Ri = ui < ii ? 1 : -1), ui < ii ? Fi.create(ui, ii, 48 | Wi) : Fi.create(ii, ui, (Ri ? Ri < 0 ? 8 : 16 : 0) | Wi)
      }
      static normalized(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ui = ii[ui];
        ii.sort(((ii, ui) => ii.from - ui.from)), ui = ii.indexOf(Ui);
        for (let ei = 1; ei < ii.length; ei++) {
          let Ui = ii[ei],
            Ri = ii[ei - 1];
          if (Ui.empty ? Ui.from <= Ri.to : Ui.from < Ri.to) {
            let Wi = Ri.from,
              mi = Math.max(Ui.to, Ri.to);
            ei <= ui && ui--, ii.splice(--ei, 2, Ui.anchor > Ui.head ? xi.range(mi, Wi) : xi.range(Wi, mi))
          }
        }
        return new xi(ii, ui)
      }
    }

    function ai(ii, ui) {
      for (let Ui of ii.IP)
        if (Ui.to > ui) throw new RangeError("Selection points outside of document")
    }
    let Ai = 0;
    class Mi {
      constructor(ii, ui, Ui, ei, Ri) {
        this.combine = ii, this.compareInput = ui, this.compare = Ui, this.isStatic = ei, this.id = Ai++, this.default = ii([]), this.extensions = "function" == typeof Ri ? Ri(this) : Ri
      }
      get reader() {
        return this
      }
      static define() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new Mi(ii.combine || (ii => ii), ii.compareInput || ((ii, ui) => ii === ui), ii.compare || (ii.combine ? (ii, ui) => ii === ui : bi), !!ii.static, ii.enables)
      }
      of(ii) {
        return new Ji([], this, 0, ii)
      }
      compute(ii, ui) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Ji(ii, this, 1, ui)
      }
      computeN(ii, ui) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Ji(ii, this, 2, ui)
      }
      from(ii, ui) {
        return ui || (ui = ii => ii), this.compute([ii], (Ui => ui(Ui.field(ii))))
      }
    }

    function bi(ii, ui) {
      return ii == ui || ii.length == ui.length && ii.every(((ii, Ui) => ii === ui[Ui]))
    }
    class Ji {
      constructor(ii, ui, Ui, ei) {
        this.dependencies = ii, this.facet = ui, this.type = Ui, this.value = ei, this.id = Ai++
      }
      dynamicSlot(ii) {
        var ui;
        let Ui = this.value,
          ei = this.facet.compareInput,
          Ri = this.id,
          Wi = ii[Ri] >> 1,
          mi = 2 == this.type,
          li = !1,
          Gi = !1,
          Ii = [];
        for (let vi of this.dependencies) "doc" == vi ? li = !0 : "selection" == vi ? Gi = !0 : 0 == (1 & (null !== (ui = ii[vi.id]) && void 0 !== ui ? ui : 1)) && Ii.push(ii[vi.id]);
        return {
          create: ii => (ii.values[Wi] = Ui(ii), 1),
          update(ii, ui) {
            if (li && ui.docChanged || Gi && (ui.docChanged || ui.selection) || Bi(ii, Ii)) {
              let ui = Ui(ii);
              if (mi ? !wi(ui, ii.values[Wi], ei) : !ei(ui, ii.values[Wi])) return ii.values[Wi] = ui, 1
            }
            return 0
          },
          reconfigure: (ii, ui) => {
            let li, Gi = ui.config.address[Ri];
            if (null != Gi) {
              let Ri = Pu(ui, Gi);
              if (this.dependencies.every((Ui => Ui instanceof Mi ? ui.facet(Ui) === ii.facet(Ui) : !(Ui instanceof iu) || ui.field(Ui, !1) == ii.field(Ui, !1))) || (mi ? wi(li = Ui(ii), Ri, ei) : ei(li = Ui(ii), Ri))) return ii.values[Wi] = Ri, 0
            } else li = Ui(ii);
            return ii.values[Wi] = li, 1
          }
        }
      }
    }

    function wi(ii, ui, Ui) {
      if (ii.length != ui.length) return !1;
      for (let ei = 0; ei < ii.length; ei++)
        if (!Ui(ii[ei], ui[ei])) return !1;
      return !0
    }

    function Bi(ii, ui) {
      let Ui = !1;
      for (let ei of ui) 1 & Su(ii, ei) && (Ui = !0);
      return Ui
    }

    function Li(ii, ui, Ui) {
      let ei = Ui.map((ui => ii[ui.id])),
        Ri = Ui.map((ii => ii.type)),
        Wi = ei.filter((ii => !(1 & ii))),
        mi = ii[ui.id] >> 1;

      function li(ii) {
        let Ui = [];
        for (let ui = 0; ui < ei.length; ui++) {
          let Wi = Pu(ii, ei[ui]);
          if (2 == Ri[ui])
            for (let ii of Wi) Ui.push(ii);
          else Ui.push(Wi)
        }
        return ui.combine(Ui)
      }
      return {
        create(ii) {
          for (let ui of ei) Su(ii, ui);
          return ii.values[mi] = li(ii), 1
        },
        update(ii, Ui) {
          if (!Bi(ii, Wi)) return 0;
          let ei = li(ii);
          return ui.compare(ei, ii.values[mi]) ? 0 : (ii.values[mi] = ei, 1)
        },
        reconfigure(ii, Ri) {
          let Wi = Bi(ii, ei),
            Gi = Ri.config.facets[ui.id],
            Ii = Ri.facet(ui);
          if (Gi && !Wi && bi(Ui, Gi)) return ii.values[mi] = Ii, 0;
          let vi = li(ii);
          return ui.compare(vi, Ii) ? (ii.values[mi] = Ii, 0) : (ii.values[mi] = vi, 1)
        }
      }
    }
    const Ci = Mi.define({
      static: !0
    });
    class iu {
      constructor(ii, ui, Ui, ei, Ri) {
        this.id = ii, this.createF = ui, this.updateF = Ui, this.compareF = ei, this.spec = Ri, this.provides = void 0
      }
      static define(ii) {
        let ui = new iu(Ai++, ii.create, ii.update, ii.compare || ((ii, ui) => ii === ui), ii);
        return ii.provide && (ui.provides = ii.provide(ui)), ui
      }
      create(ii) {
        let ui = ii.facet(Ci).find((ii => ii.field == this));
        return ((null === ui || void 0 === ui ? void 0 : ui.create) || this.createF)(ii)
      }
      slot(ii) {
        let ui = ii[this.id] >> 1;
        return {
          create: ii => (ii.values[ui] = this.create(ii), 1),
          update: (ii, Ui) => {
            let ei = ii.values[ui],
              Ri = this.updateF(ei, Ui);
            return this.compareF(ei, Ri) ? 0 : (ii.values[ui] = Ri, 1)
          },
          reconfigure: (ii, Ui) => {
            let ei, Ri = ii.facet(Ci),
              Wi = Ui.facet(Ci);
            return (ei = Ri.find((ii => ii.field == this))) && ei != Wi.find((ii => ii.field == this)) ? (ii.values[ui] = ei.create(ii), 1) : null != Ui.config.address[this.id] ? (ii.values[ui] = Ui.field(this), 0) : (ii.values[ui] = this.create(ii), 1)
          }
        }
      }
      init(ii) {
        return [this, Ci.of({
          field: this,
          create: ii
        })]
      }
      get extension() {
        return this
      }
    }
    const uu = 4,
      Uu = 3,
      eu = 2,
      Ru = 1;

    function Wu(ii) {
      return ui => new lu(ui, ii)
    }
    const mu = {
      highest: Wu(0),
      high: Wu(Ru),
      default: Wu(eu),
      low: Wu(Uu),
      lowest: Wu(uu)
    };
    class lu {
      constructor(ii, ui) {
        this.inner = ii, this.prec = ui
      }
    }
    class Gu {
      of(ii) {
        return new Iu(this, ii)
      }
      reconfigure(ii) {
        return Gu.reconfigure.of({
          compartment: this,
          extension: ii
        })
      }
      get(ii) {
        return ii.config.compartments.get(this)
      }
    }
    class Iu {
      constructor(ii, ui) {
        this.compartment = ii, this.inner = ui
      }
    }
    class vu {
      constructor(ii, ui, Ui, ei, Ri, Wi) {
        for (this.base = ii, this.compartments = ui, this.dynamicSlots = Ui, this.address = ei, this.staticValues = Ri, this.facets = Wi, this.statusTemplate = []; this.statusTemplate.length < Ui.length;) this.statusTemplate.push(0)
      }
      staticFacet(ii) {
        let ui = this.address[ii.id];
        return null == ui ? ii.default : this.staticValues[ui >> 1]
      }
      static resolve(ii, ui, Ui) {
        let ei = [],
          Ri = Object.create(null),
          Wi = new Map;
        for (let Si of function(ii, ui, Ui) {
            let ei = [
                [],
                [],
                [],
                [],
                []
              ],
              Ri = new Map;

            function Wi(ii, mi) {
              let li = Ri.get(ii);
              if (null != li) {
                if (li <= mi) return;
                let ui = ei[li].indexOf(ii);
                ui > -1 && ei[li].splice(ui, 1), ii instanceof Iu && Ui.delete(ii.compartment)
              }
              if (Ri.set(ii, mi), Array.isArray(ii))
                for (let ui of ii) Wi(ui, mi);
              else if (ii instanceof Iu) {
                if (Ui.has(ii.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let ei = ui.get(ii.compartment) || ii.inner;
                Ui.set(ii.compartment, ei), Wi(ei, mi)
              } else if (ii instanceof lu) Wi(ii.inner, ii.prec);
              else if (ii instanceof iu) ei[mi].push(ii), ii.provides && Wi(ii.provides, mi);
              else if (ii instanceof Ji) ei[mi].push(ii), ii.facet.extensions && Wi(ii.facet.extensions, eu);
              else {
                let ui = ii.extension;
                if (!ui) throw new Error(`Unrecognized extension value in extension set (${ii}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                Wi(ui, mi)
              }
            }
            return Wi(ii, eu), ei.reduce(((ii, ui) => ii.concat(ui)))
          }(ii, ui, Wi)) Si instanceof iu ? ei.push(Si) : (Ri[Si.facet.id] || (Ri[Si.facet.id] = [])).push(Si);
        let mi = Object.create(null),
          li = [],
          Gi = [];
        for (let Si of ei) mi[Si.id] = Gi.length << 1, Gi.push((ii => Si.slot(ii)));
        let Ii = null === Ui || void 0 === Ui ? void 0 : Ui.config.facets;
        for (let Si in Ri) {
          let ii = Ri[Si],
            ui = ii[0].facet,
            ei = Ii && Ii[Si] || [];
          if (ii.every((ii => 0 == ii.type)))
            if (mi[ui.id] = li.length << 1 | 1, bi(ei, ii)) li.push(Ui.facet(ui));
            else {
              let ei = ui.combine(ii.map((ii => ii.value)));
              li.push(Ui && ui.compare(ei, Ui.facet(ui)) ? Ui.facet(ui) : ei)
            }
          else {
            for (let ui of ii) 0 == ui.type ? (mi[ui.id] = li.length << 1 | 1, li.push(ui.value)) : (mi[ui.id] = Gi.length << 1, Gi.push((ii => ui.dynamicSlot(ii))));
            mi[ui.id] = Gi.length << 1, Gi.push((Ui => Li(Ui, ui, ii)))
          }
        }
        let vi = Gi.map((ii => ii(mi)));
        return new vu(ii, Wi, vi, mi, li, Ri)
      }
    }

    function Su(ii, ui) {
      if (1 & ui) return 2;
      let Ui = ui >> 1,
        ei = ii.status[Ui];
      if (4 == ei) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & ei) return ei;
      ii.status[Ui] = 4;
      let Ri = ii.computeSlot(ii, ii.config.dynamicSlots[Ui]);
      return ii.status[Ui] = 2 | Ri
    }

    function Pu(ii, ui) {
      return 1 & ui ? ii.config.staticValues[ui >> 1] : ii.values[ui >> 1]
    }
    const Du = Mi.define(),
      Zu = Mi.define({
        combine: ii => ii.some((ii => ii)),
        static: !0
      }),
      Xu = Mi.define({
        combine: ii => ii.length ? ii[0] : void 0,
        static: !0
      }),
      Qu = Mi.define(),
      zu = Mi.define(),
      Yu = Mi.define(),
      du = Mi.define({
        combine: ii => !!ii.length && ii[0]
      });
    class su {
      constructor(ii, ui) {
        this.type = ii, this.value = ui
      }
      static define() {
        return new Ou
      }
    }
    class Ou {
      of(ii) {
        return new su(this, ii)
      }
    }
    class tu {
      constructor(ii) {
        this.map = ii
      }
      of(ii) {
        return new Tu(this, ii)
      }
    }
    class Tu {
      constructor(ii, ui) {
        this.type = ii, this.value = ui
      }
      map(ii) {
        let ui = this.type.map(this.value, ii);
        return void 0 === ui ? void 0 : ui == this.value ? this : new Tu(this.type, ui)
      }
      is(ii) {
        return this.type == ii
      }
      static define() {
        return new tu((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (ii => ii))
      }
      static mapEffects(ii, ui) {
        if (!ii.length) return ii;
        let Ui = [];
        for (let ei of ii) {
          let ii = ei.map(ui);
          ii && Ui.push(ii)
        }
        return Ui
      }
    }
    Tu.reconfigure = Tu.define(), Tu.appendConfig = Tu.define();
    class qu {
      constructor(ii, ui, Ui, ei, Ri, Wi) {
        this.startState = ii, this.changes = ui, this.selection = Ui, this.effects = ei, this.annotations = Ri, this.scrollIntoView = Wi, this._doc = null, this._state = null, Ui && ai(Ui, ui.newLength), Ri.some((ii => ii.type == qu.time)) || (this.annotations = Ri.concat(qu.time.of(Date.now())))
      }
      static create(ii, ui, Ui, ei, Ri, Wi) {
        return new qu(ii, ui, Ui, ei, Ri, Wi)
      }
      get newDoc() {
        return this._doc || (this._doc = this.changes.apply(this.startState.doc))
      }
      get newSelection() {
        return this.selection || this.startState.selection.map(this.changes)
      }
      get state() {
        return this._state || this.startState.applyTransaction(this), this._state
      }
      annotation(ii) {
        for (let ui of this.annotations)
          if (ui.type == ii) return ui.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(ii) {
        let ui = this.annotation(qu.userEvent);
        return !(!ui || !(ui == ii || ui.length > ii.length && ui.slice(0, ii.length) == ii && "." == ui[ii.length]))
      }
    }

    function hu(ii, ui) {
      let Ui = [];
      for (let ei = 0, Ri = 0;;) {
        let Wi, mi;
        if (ei < ii.length && (Ri == ui.length || ui[Ri] >= ii[ei])) Wi = ii[ei++], mi = ii[ei++];
        else {
          if (!(Ri < ui.length)) return Ui;
          Wi = ui[Ri++], mi = ui[Ri++]
        }!Ui.length || Ui[Ui.length - 1] < Wi ? Ui.push(Wi, mi) : Ui[Ui.length - 1] < mi && (Ui[Ui.length - 1] = mi)
      }
    }

    function gu(ii, ui, Ui) {
      var ei;
      let Ri, Wi, mi;
      return Ui ? (Ri = ui.changes, Wi = Ei.empty(ui.changes.length), mi = ii.changes.compose(ui.changes)) : (Ri = ui.changes.map(ii.changes), Wi = ii.changes.mapDesc(ui.changes, !0), mi = ii.changes.compose(Ri)), {
        changes: mi,
        selection: ui.selection ? ui.selection.map(Wi) : null === (ei = ii.selection) || void 0 === ei ? void 0 : ei.map(Ri),
        effects: Tu.mapEffects(ii.effects, Ri).concat(Tu.mapEffects(ui.effects, Wi)),
        annotations: ii.annotations.length ? ii.annotations.concat(ui.annotations) : ui.annotations,
        scrollIntoView: ii.scrollIntoView || ui.scrollIntoView
      }
    }

    function ru(ii, ui, Ui) {
      let ei = ui.selection,
        Ri = nu(ui.annotations);
      return ui.userEvent && (Ri = Ri.concat(qu.userEvent.of(ui.userEvent))), {
        changes: ui.changes instanceof Ei ? ui.changes : Ei.of(ui.changes || [], Ui, ii.facet(Xu)),
        selection: ei && (ei instanceof xi ? ei : xi.single(ei.anchor, ei.head)),
        effects: nu(ui.effects),
        annotations: Ri,
        scrollIntoView: !!ui.scrollIntoView
      }
    }

    function ku(ii, ui, Ui) {
      let ei = ru(ii, ui.length ? ui[0] : {}, ii.doc.length);
      ui.length && !1 === ui[0].filter && (Ui = !1);
      for (let Wi = 1; Wi < ui.length; Wi++) {
        !1 === ui[Wi].filter && (Ui = !1);
        let Ri = !!ui[Wi].sequential;
        ei = gu(ei, ru(ii, ui[Wi], Ri ? ei.changes.newLength : ii.doc.length), Ri)
      }
      let Ri = qu.create(ii, ei.changes, ei.selection, ei.effects, ei.annotations, ei.scrollIntoView);
      return function(ii) {
        let ui = ii.startState,
          Ui = ui.facet(Yu),
          ei = ii;
        for (let Ri = Ui.length - 1; Ri >= 0; Ri--) {
          let Wi = Ui[Ri](ii);
          Wi && Object.keys(Wi).length && (ei = gu(ei, ru(ui, Wi, ii.changes.newLength), !0))
        }
        return ei == ii ? ii : qu.create(ui, ii.changes, ii.selection, ei.effects, ei.annotations, ei.scrollIntoView)
      }(Ui ? function(ii) {
        let ui = ii.startState,
          Ui = !0;
        for (let Ri of ui.facet(Qu)) {
          let ui = Ri(ii);
          if (!1 === ui) {
            Ui = !1;
            break
          }
          Array.isArray(ui) && (Ui = !0 === Ui ? ui : hu(Ui, ui))
        }
        if (!0 !== Ui) {
          let ei, Ri;
          if (!1 === Ui) Ri = ii.changes.invertedDesc, ei = Ei.empty(ui.doc.length);
          else {
            let ui = ii.changes.filter(Ui);
            ei = ui.changes, Ri = ui.filtered.mapDesc(ui.changes).invertedDesc
          }
          ii = qu.create(ui, ei, ii.selection && ii.selection.map(Ri), Tu.mapEffects(ii.effects, Ri), ii.annotations, ii.scrollIntoView)
        }
        let ei = ui.facet(zu);
        for (let Ri = ei.length - 1; Ri >= 0; Ri--) {
          let Ui = ei[Ri](ii);
          ii = Ui instanceof qu ? Ui : Array.isArray(Ui) && 1 == Ui.length && Ui[0] instanceof qu ? Ui[0] : ku(ui, nu(Ui), !1)
        }
        return ii
      }(Ri) : Ri)
    }
    qu.time = su.define(), qu.userEvent = su.define(), qu.addToHistory = su.define(), qu.remote = su.define();
    const ju = [];

    function nu(ii) {
      return null == ii ? ju : Array.isArray(ii) ? ii : [ii]
    }
    var Vu = function(ii) {
      return ii[ii.Word = 0] = "Word", ii[ii.Space = 1] = "Space", ii[ii.Other = 2] = "Other", ii
    }(Vu || (Vu = {}));
    const Hu = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let Eu;
    try {
      Eu = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (RU) {}

    function fu(ii) {
      return ui => {
        if (!/\S/.test(ui)) return Vu.Space;
        if (function(ii) {
            if (Eu) return Eu.test(ii);
            for (let ui = 0; ui < ii.length; ui++) {
              let Ui = ii[ui];
              if (/\w/.test(Ui) || Ui > "\x80" && (Ui.toUpperCase() != Ui.toLowerCase() || Hu.test(Ui))) return !0
            }
            return !1
          }(ui)) return Vu.Word;
        for (let Ui = 0; Ui < ii.length; Ui++)
          if (ui.indexOf(ii[Ui]) > -1) return Vu.Word;
        return Vu.Other
      }
    }
    class Nu {
      constructor(ii, ui, Ui, ei, Ri, Wi) {
        this.config = ii, this.doc = ui, this.selection = Ui, this.values = ei, this.status = ii.statusTemplate.slice(), this.computeSlot = Ri, Wi && (Wi._state = this);
        for (let mi = 0; mi < this.config.dynamicSlots.length; mi++) Su(this, mi << 1);
        this.computeSlot = null
      }
      field(ii) {
        let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ui = this.config.address[ii.id];
        if (null != Ui) return Su(this, Ui), Pu(this, Ui);
        if (ui) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
        return ku(this, ui, !0)
      }
      applyTransaction(ii) {
        let ui, Ui = this.config,
          {
            base: ei,
            compartments: Ri
          } = Ui;
        for (let mi of ii.effects) mi.is(Gu.reconfigure) ? (Ui && (Ri = new Map, Ui.compartments.forEach(((ii, ui) => Ri.set(ui, ii))), Ui = null), Ri.set(mi.value.compartment, mi.value.extension)) : mi.is(Tu.reconfigure) ? (Ui = null, ei = mi.value) : mi.is(Tu.appendConfig) && (Ui = null, ei = nu(ei).concat(mi.value));
        if (Ui) ui = ii.startState.values.slice();
        else {
          Ui = vu.resolve(ei, Ri, this), ui = new Nu(Ui, this.doc, this.selection, Ui.dynamicSlots.map((() => null)), ((ii, ui) => ui.reconfigure(ii, this)), null).values
        }
        let Wi = ii.startState.facet(Zu) ? ii.newSelection : ii.newSelection.asSingle();
        new Nu(Ui, ii.newDoc, Wi, ui, ((ui, Ui) => Ui.update(ui, ii)), ii)
      }
      replaceSelection(ii) {
        return "string" == typeof ii && (ii = this.toText(ii)), this.changeByRange((ui => ({
          changes: {
            from: ui.from,
            to: ui.to,
            insert: ii
          },
          range: xi.cursor(ui.from + ii.length)
        })))
      }
      changeByRange(ii) {
        let ui = this.selection,
          Ui = ii(ui.IP[0]),
          ei = this.changes(Ui.changes),
          Ri = [Ui.range],
          Wi = nu(Ui.effects);
        for (let mi = 1; mi < ui.IP.length; mi++) {
          let Ui = ii(ui.IP[mi]),
            li = this.changes(Ui.changes),
            Gi = li.map(ei);
          for (let ii = 0; ii < mi; ii++) Ri[ii] = Ri[ii].map(Gi);
          let Ii = ei.mapDesc(li, !0);
          Ri.push(Ui.range.map(Ii)), ei = ei.compose(Gi), Wi = Tu.mapEffects(Wi, Gi).concat(Tu.mapEffects(nu(Ui.effects), Ii))
        }
        return {
          changes: ei,
          selection: xi.create(Ri, ui.mainIndex),
          effects: Wi
        }
      }
      changes() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return ii instanceof Ei ? ii : Ei.of(ii, this.doc.length, this.facet(Nu.lineSeparator))
      }
      toText(ii) {
        return Xi.of(ii.split(this.facet(Nu.lineSeparator) || ni))
      }
      sliceDoc() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(ii, ui, this.lineBreak)
      }
      facet(ii) {
        let ui = this.config.address[ii.id];
        return null == ui ? ii.default : (Su(this, ui), Pu(this, ui))
      }
      toJSON(ii) {
        let ui = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (ii)
          for (let Ui in ii) {
            let ei = ii[Ui];
            ei instanceof iu && null != this.config.address[ei.id] && (ui[Ui] = ei.spec.toJSON(this.field(ii[Ui]), this))
          }
        return ui
      }
      static fromJSON(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ui = arguments.length > 2 ? arguments[2] : void 0;
        if (!ii || "string" != typeof ii.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let ei = [];
        if (Ui)
          for (let Ri in Ui)
            if (Object.prototype.hasOwnProperty.call(ii, Ri)) {
              let ui = Ui[Ri],
                Wi = ii[Ri];
              ei.push(ui.init((ii => ui.spec.fromJSON(Wi, ii))))
            } return Nu.create({
          doc: ii.doc,
          selection: xi.fromJSON(ii.selection),
          extensions: ui.extensions ? ei.concat([ui.extensions]) : ei
        })
      }
      static create() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          ui = vu.resolve(ii.extensions || [], new Map),
          Ui = ii.doc instanceof Xi ? ii.doc : Xi.of((ii.doc || "").split(ui.staticFacet(Nu.lineSeparator) || ni)),
          ei = ii.selection ? ii.selection instanceof xi ? ii.selection : xi.single(ii.selection.anchor, ii.selection.head) : xi.single(0);
        return ai(ei, Ui.length), ui.staticFacet(Zu) || (ei = ei.asSingle()), new Nu(ui, Ui, ei, ui.dynamicSlots.map((() => null)), ((ii, ui) => ui.create(ii)), null)
      }
      get tabSize() {
        return this.facet(Nu.tabSize)
      }
      get lineBreak() {
        return this.facet(Nu.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(du)
      }
      phrase(ii) {
        for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
        for (let Ri of this.facet(Nu.phrases))
          if (Object.prototype.hasOwnProperty.call(Ri, ii)) {
            ii = Ri[ii];
            break
          } return Ui.length && (ii = ii.replace(/\$(\$|\d*)/g, ((ii, ui) => {
          if ("$" == ui) return "$";
          let ei = +(ui || 1);
          return !ei || ei > Ui.length ? ii : Ui[ei - 1]
        }))), ii
      }
      languageDataAt(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          ei = [];
        for (let Ri of this.facet(Du))
          for (let Wi of Ri(this, ui, Ui)) Object.prototype.hasOwnProperty.call(Wi, ii) && ei.push(Wi[ii]);
        return ei
      }
      charCategorizer(ii) {
        let ui = this.languageDataAt("wordChars", ii);
        return fu(ui.length ? ui[0] : "")
      }
      wordAt(ii) {
        let {
          text: ui,
          from: Ui,
          length: ei
        } = this.doc.lineAt(ii), Ri = this.charCategorizer(ii), Wi = ii - Ui, mi = ii - Ui;
        for (; Wi > 0;) {
          let ii = gi(ui, Wi, !1);
          if (Ri(ui.slice(ii, Wi)) != Vu.Word) break;
          Wi = ii
        }
        for (; mi < ei;) {
          let ii = gi(ui, mi);
          if (Ri(ui.slice(mi, ii)) != Vu.Word) break;
          mi = ii
        }
        return Wi == mi ? null : xi.range(Wi + Ui, mi + Ui)
      }
    }

    function yu(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        ei = {};
      for (let Ri of ii)
        for (let ii of Object.keys(Ri)) {
          let ui = Ri[ii],
            Wi = ei[ii];
          if (void 0 === Wi) ei[ii] = ui;
          else if (Wi === ui || void 0 === ui);
          else {
            if (!Object.hasOwnProperty.call(Ui, ii)) throw new Error("Config merge conflict for field " + ii);
            ei[ii] = Ui[ii](Wi, ui)
          }
        }
      for (let Ri in ui) void 0 === ei[Ri] && (ei[Ri] = ui[Ri]);
      return ei
    }
    Nu.allowMultipleSelections = Zu, Nu.tabSize = Mi.define({
      combine: ii => ii.length ? ii[0] : 4
    }), Nu.lineSeparator = Xu, Nu.readOnly = du, Nu.phrases = Mi.define({
      compare(ii, ui) {
        let Ui = Object.keys(ii),
          ei = Object.keys(ui);
        return Ui.length == ei.length && Ui.every((Ui => ii[Ui] == ui[Ui]))
      }
    }), Nu.languageData = Du, Nu.changeFilter = Qu, Nu.transactionFilter = zu, Nu.transactionExtender = Yu, Gu.reconfigure = Tu.define();
    class Ku {
      eq(ii) {
        return this == ii
      }
      range(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii;
        return ou.create(ii, ui, this)
      }
    }

    function cu(ii, ui) {
      return ii == ui || ii.constructor == ui.constructor && ii.eq(ui)
    }
    Ku.prototype.startSide = Ku.prototype.endSide = 0, Ku.prototype.point = !1, Ku.prototype.mapMode = Vi.TrackDel;
    class ou {
      constructor(ii, ui, Ui) {
        this.from = ii, this.to = ui, this.value = Ui
      }
      static create(ii, ui, Ui) {
        return new ou(ii, ui, Ui)
      }
    }

    function Fu(ii, ui) {
      return ii.from - ui.from || ii.value.startSide - ui.value.startSide
    }
    class xu {
      constructor(ii, ui, Ui, ei) {
        this.from = ii, this.to = ui, this.value = Ui, this.maxPoint = ei
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Ri = Ui ? this.to : this.from;
        for (let Wi = ei, mi = Ri.length;;) {
          if (Wi == mi) return Wi;
          let ei = Wi + mi >> 1,
            li = Ri[ei] - ii || (Ui ? this.value[ei].endSide : this.value[ei].startSide) - ui;
          if (ei == Wi) return li >= 0 ? Wi : mi;
          li >= 0 ? mi = ei : Wi = ei + 1
        }
      }
      between(ii, ui, Ui, ei) {
        for (let Ri = this.findIndex(ui, -1e9, !0), Wi = this.findIndex(Ui, 1e9, !1, Ri); Ri < Wi; Ri++)
          if (!1 === ei(this.from[Ri] + ii, this.to[Ri] + ii, this.value[Ri])) return !1
      }
      map(ii, ui) {
        let Ui = [],
          ei = [],
          Ri = [],
          Wi = -1,
          mi = -1;
        for (let li = 0; li < this.value.length; li++) {
          let Gi, Ii, vi = this.value[li],
            Si = this.from[li] + ii,
            Pi = this.to[li] + ii;
          if (Si == Pi) {
            let ii = ui.mapPos(Si, vi.startSide, vi.mapMode);
            if (null == ii) continue;
            if (Gi = Ii = ii, vi.startSide != vi.endSide && (Ii = ui.mapPos(Si, vi.endSide), Ii < Gi)) continue
          } else if (Gi = ui.mapPos(Si, vi.startSide), Ii = ui.mapPos(Pi, vi.endSide), Gi > Ii || Gi == Ii && vi.startSide > 0 && vi.endSide <= 0) continue;
          (Ii - Gi || vi.endSide - vi.startSide) < 0 || (Wi < 0 && (Wi = Gi), vi.point && (mi = Math.max(mi, Ii - Gi)), Ui.push(vi), ei.push(Gi - Wi), Ri.push(Ii - Wi))
        }
        return {
          mapped: Ui.length ? new xu(ei, Ri, Ui, mi) : null,
          pos: Wi
        }
      }
    }
    class au {
      constructor(ii, ui, Ui, ei) {
        this.chunkPos = ii, this.chunk = ui, this.nextLayer = Ui, this.maxPoint = ei
      }
      static create(ii, ui, Ui, ei) {
        return new au(ii, ui, Ui, ei)
      }
      get length() {
        let ii = this.chunk.length - 1;
        return ii < 0 ? 0 : Math.max(this.chunkEnd(ii), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let ii = this.nextLayer.size;
        for (let ui of this.chunk) ii += ui.value.length;
        return ii
      }
      chunkEnd(ii) {
        return this.chunkPos[ii] + this.chunk[ii].length
      }
      update(ii) {
        let {
          add: ui = [],
          sort: Ui = !1,
          filterFrom: ei = 0,
          filterTo: Ri = this.length
        } = ii, Wi = ii.filter;
        if (0 == ui.length && !Wi) return this;
        if (Ui && (ui = ui.slice().sort(Fu)), this.isEmpty) return ui.length ? au.of(ui) : this;
        let mi = new bu(this, null, -1).goto(0),
          li = 0,
          Gi = [],
          Ii = new Au;
        for (; mi.value || li < ui.length;)
          if (li < ui.length && (mi.from - ui[li].from || mi.startSide - ui[li].value.startSide) >= 0) {
            let ii = ui[li++];
            Ii.addInner(ii.from, ii.to, ii.value) || Gi.push(ii)
          } else 1 == mi.rangeIndex && mi.chunkIndex < this.chunk.length && (li == ui.length || this.chunkEnd(mi.chunkIndex) < ui[li].from) && (!Wi || ei > this.chunkEnd(mi.chunkIndex) || Ri < this.chunkPos[mi.chunkIndex]) && Ii.addChunk(this.chunkPos[mi.chunkIndex], this.chunk[mi.chunkIndex]) ? mi.nextChunk() : ((!Wi || ei > mi.to || Ri < mi.from || Wi(mi.from, mi.to, mi.value)) && (Ii.addInner(mi.from, mi.to, mi.value) || Gi.push(ou.create(mi.from, mi.to, mi.value))), mi.next());
        return Ii.finishInner(this.nextLayer.isEmpty && !Gi.length ? au.empty : this.nextLayer.update({
          add: Gi,
          filter: Wi,
          filterFrom: ei,
          filterTo: Ri
        }))
      }
      map(ii) {
        if (ii.empty || this.isEmpty) return this;
        let ui = [],
          Ui = [],
          ei = -1;
        for (let Wi = 0; Wi < this.chunk.length; Wi++) {
          let Ri = this.chunkPos[Wi],
            mi = this.chunk[Wi],
            li = ii.touchesRange(Ri, Ri + mi.length);
          if (!1 === li) ei = Math.max(ei, mi.maxPoint), ui.push(mi), Ui.push(ii.mapPos(Ri));
          else if (!0 === li) {
            let {
              mapped: Wi,
              pos: li
            } = mi.map(Ri, ii);
            Wi && (ei = Math.max(ei, Wi.maxPoint), ui.push(Wi), Ui.push(li))
          }
        }
        let Ri = this.nextLayer.map(ii);
        return 0 == ui.length ? Ri : new au(Ui, ui, Ri || au.empty, ei)
      }
      between(ii, ui, Ui) {
        if (!this.isEmpty) {
          for (let ei = 0; ei < this.chunk.length; ei++) {
            let Ri = this.chunkPos[ei],
              Wi = this.chunk[ei];
            if (ui >= Ri && ii <= Ri + Wi.length && !1 === Wi.between(Ri, ii - Ri, ui - Ri, Ui)) return
          }
          this.nextLayer.between(ii, ui, Ui)
        }
      }
      iter() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return Ju.from([this]).goto(ii)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Ju.from(ii).goto(ui)
      }
      static compare(ii, ui, Ui, ei) {
        let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Wi = ii.filter((ii => ii.maxPoint > 0 || !ii.isEmpty && ii.maxPoint >= Ri)),
          mi = ui.filter((ii => ii.maxPoint > 0 || !ii.isEmpty && ii.maxPoint >= Ri)),
          li = Mu(Wi, mi, Ui),
          Gi = new Bu(Wi, li, Ri),
          Ii = new Bu(mi, li, Ri);
        Ui.iterGaps(((ii, ui, Ui) => pu(Gi, ii, Ii, ui, Ui, ei))), Ui.empty && 0 == Ui.length && pu(Gi, 0, Ii, 0, 0, ei)
      }
      static eq(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ei = arguments.length > 3 ? arguments[3] : void 0;
        null == ei && (ei = 999999999);
        let Ri = ii.filter((ii => !ii.isEmpty && ui.indexOf(ii) < 0)),
          Wi = ui.filter((ui => !ui.isEmpty && ii.indexOf(ui) < 0));
        if (Ri.length != Wi.length) return !1;
        if (!Ri.length) return !0;
        let mi = Mu(Ri, Wi),
          li = new Bu(Ri, mi, 0).goto(Ui),
          Gi = new Bu(Wi, mi, 0).goto(Ui);
        for (;;) {
          if (li.to != Gi.to || !Lu(li.active, Gi.active) || li.point && (!Gi.point || !cu(li.point, Gi.point))) return !1;
          if (li.to > ei) return !0;
          li.next(), Gi.next()
        }
      }
      static spans(ii, ui, Ui, ei) {
        let Ri = new Bu(ii, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(ui),
          Wi = ui,
          mi = Ri.openStart;
        for (;;) {
          let ii = Math.min(Ri.to, Ui);
          if (Ri.point) {
            let Ui = Ri.activeForPoint(Ri.to),
              li = Ri.pointFrom < ui ? Ui.length + 1 : Ri.point.startSide < 0 ? Ui.length : Math.min(Ui.length, mi);
            ei.point(Wi, ii, Ri.point, Ui, li, Ri.pointRank), mi = Math.min(Ri.openEnd(ii), Ui.length)
          } else ii > Wi && (ei.span(Wi, ii, Ri.active, mi), mi = Ri.openEnd(ii));
          if (Ri.to > Ui) return mi + (Ri.point && Ri.to > Ui ? 1 : 0);
          Wi = Ri.to, Ri.next()
        }
      }
      static of (ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ui = new Au;
        for (let ei of ii instanceof ou ? [ii] : ui ? function(ii) {
            if (ii.length > 1)
              for (let ui = ii[0], Ui = 1; Ui < ii.length; Ui++) {
                let ei = ii[Ui];
                if (Fu(ui, ei) > 0) return ii.slice().sort(Fu);
                ui = ei
              }
            return ii
          }(ii) : ii) Ui.add(ei.from, ei.to, ei.value);
        return Ui.finish()
      }
      static join(ii) {
        if (!ii.length) return au.empty;
        let ui = ii[ii.length - 1];
        for (let Ui = ii.length - 2; Ui >= 0; Ui--)
          for (let ei = ii[Ui]; ei != au.empty; ei = ei.nextLayer) ui = new au(ei.chunkPos, ei.chunk, ui, Math.max(ei.maxPoint, ui.maxPoint));
        return ui
      }
    }
    au.empty = new au([], [], null, -1), au.empty.nextLayer = au.empty;
    class Au {
      finishChunk(ii) {
        this.chunks.push(new xu(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, ii && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(ii, ui, Ui) {
        this.addInner(ii, ui, Ui) || (this.nextLayer || (this.nextLayer = new Au)).add(ii, ui, Ui)
      }
      addInner(ii, ui, Ui) {
        let ei = ii - this.lastTo || Ui.startSide - this.last.endSide;
        if (ei <= 0 && (ii - this.lastFrom || Ui.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(ei < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = ii), this.from.push(ii - this.chunkStart), this.to.push(ui - this.chunkStart), this.last = Ui, this.lastFrom = ii, this.lastTo = ui, this.value.push(Ui), Ui.point && (this.maxPoint = Math.max(this.maxPoint, ui - ii)), !0)
      }
      addChunk(ii, ui) {
        if ((ii - this.lastTo || ui.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, ui.maxPoint), this.chunks.push(ui), this.chunkPos.push(ii);
        let Ui = ui.value.length - 1;
        return this.last = ui.value[Ui], this.lastFrom = ui.from[Ui] + ii, this.lastTo = ui.to[Ui] + ii, !0
      }
      finish() {
        return this.finishInner(au.empty)
      }
      finishInner(ii) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return ii;
        let ui = au.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(ii) : ii, this.setMaxPoint);
        return this.from = null, ui
      }
    }

    function Mu(ii, ui, Ui) {
      let ei = new Map;
      for (let Wi of ii)
        for (let ii = 0; ii < Wi.chunk.length; ii++) Wi.chunk[ii].maxPoint <= 0 && ei.set(Wi.chunk[ii], Wi.chunkPos[ii]);
      let Ri = new Set;
      for (let Wi of ui)
        for (let ii = 0; ii < Wi.chunk.length; ii++) {
          let ui = ei.get(Wi.chunk[ii]);
          null == ui || (Ui ? Ui.mapPos(ui) : ui) != Wi.chunkPos[ii] || (null === Ui || void 0 === Ui ? void 0 : Ui.touchesRange(ui, ui + Wi.chunk[ii].length)) || Ri.add(Wi.chunk[ii])
        }
      return Ri
    }
    class bu {
      constructor(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = ii, this.skip = ui, this.minPoint = Ui, this.rank = ei
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(ii, ui, !1), this
      }
      gotoInner(ii, ui, Ui) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let ui = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(ui) || this.layer.chunkEnd(this.chunkIndex) < ii || ui.maxPoint < this.minPoint)) break;
          this.chunkIndex++, Ui = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let ei = this.layer.chunk[this.chunkIndex].findIndex(ii - this.layer.chunkPos[this.chunkIndex], ui, !0);
          (!Ui || this.rangeIndex < ei) && this.setRangeIndex(ei)
        }
        this.next()
      }
      forward(ii, ui) {
        (this.to - ii || this.endSide - ui) < 0 && this.gotoInner(ii, ui, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let ii = this.layer.chunkPos[this.chunkIndex],
              ui = this.layer.chunk[this.chunkIndex],
              Ui = ii + ui.from[this.rangeIndex];
            if (this.from = Ui, this.to = ii + ui.to[this.rangeIndex], this.value = ui.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
          }
        }
      }
      setRangeIndex(ii) {
        if (ii == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = ii
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(ii) {
        return this.from - ii.from || this.startSide - ii.startSide || this.rank - ii.rank || this.to - ii.to || this.endSide - ii.endSide
      }
    }
    class Ju {
      constructor(ii) {
        this.heap = ii
      }
      static from(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          ei = [];
        for (let Ri = 0; Ri < ii.length; Ri++)
          for (let Wi = ii[Ri]; !Wi.isEmpty; Wi = Wi.nextLayer) Wi.maxPoint >= Ui && ei.push(new bu(Wi, ui, Ui, Ri));
        return 1 == ei.length ? ei[0] : new Ju(ei)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let Ui of this.heap) Ui.goto(ii, ui);
        for (let Ui = this.heap.length >> 1; Ui >= 0; Ui--) wu(this.heap, Ui);
        return this.next(), this
      }
      forward(ii, ui) {
        for (let Ui of this.heap) Ui.forward(ii, ui);
        for (let Ui = this.heap.length >> 1; Ui >= 0; Ui--) wu(this.heap, Ui);
        (this.to - ii || this.value.endSide - ui) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let ii = this.heap[0];
          this.from = ii.from, this.to = ii.to, this.value = ii.value, this.rank = ii.rank, ii.value && ii.next(), wu(this.heap, 0)
        }
      }
    }

    function wu(ii, ui) {
      for (let Ui = ii[ui];;) {
        let ei = 1 + (ui << 1);
        if (ei >= ii.length) break;
        let Ri = ii[ei];
        if (ei + 1 < ii.length && Ri.compare(ii[ei + 1]) >= 0 && (Ri = ii[ei + 1], ei++), Ui.compare(Ri) < 0) break;
        ii[ei] = Ui, ii[ui] = Ri, ui = ei
      }
    }
    class Bu {
      constructor(ii, ui, Ui) {
        this.minPoint = Ui, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Ju.from(ii, ui, Ui)
      }
      goto(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(ii, ui), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = ii, this.endSide = ui, this.openStart = -1, this.next(), this
      }
      forward(ii, ui) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - ii || this.active[this.minActive].endSide - ui) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(ii, ui)
      }
      removeActive(ii) {
        Cu(this.active, ii), Cu(this.activeTo, ii), Cu(this.activeRank, ii), this.minActive = uU(this.active, this.activeTo)
      }
      addActive(ii) {
        let ui = 0,
          {
            value: Ui,
            to: ei,
            rank: Ri
          } = this.cursor;
        for (; ui < this.activeRank.length && (Ri - this.activeRank[ui] || ei - this.activeTo[ui]) > 0;) ui++;
        iU(this.active, ui, Ui), iU(this.activeTo, ui, ei), iU(this.activeRank, ui, Ri), ii && iU(ii, ui, this.cursor.from), this.minActive = uU(this.active, this.activeTo)
      }
      next() {
        let ii = this.to,
          ui = this.point;
        this.point = null;
        let Ui = this.openStart < 0 ? [] : null;
        for (;;) {
          let ei = this.minActive;
          if (ei > -1 && (this.activeTo[ei] - this.cursor.from || this.active[ei].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[ei] > ii) {
              this.to = this.activeTo[ei], this.endSide = this.active[ei].endSide;
              break
            }
            this.removeActive(ei), Ui && Cu(Ui, ei)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > ii) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let ii = this.cursor.value;
              if (ii.point) {
                if (!(ui && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = ii, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = ii.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(Ui), this.cursor.next()
            }
          }
        }
        if (Ui) {
          this.openStart = 0;
          for (let ui = Ui.length - 1; ui >= 0 && Ui[ui] < ii; ui--) this.openStart++
        }
      }
      activeForPoint(ii) {
        if (!this.active.length) return this.active;
        let ui = [];
        for (let Ui = this.active.length - 1; Ui >= 0 && !(this.activeRank[Ui] < this.pointRank); Ui--)(this.activeTo[Ui] > ii || this.activeTo[Ui] == ii && this.active[Ui].endSide >= this.point.endSide) && ui.push(this.active[Ui]);
        return ui.reverse()
      }
      openEnd(ii) {
        let ui = 0;
        for (let Ui = this.activeTo.length - 1; Ui >= 0 && this.activeTo[Ui] > ii; Ui--) ui++;
        return ui
      }
    }

    function pu(ii, ui, Ui, ei, Ri, Wi) {
      ii.goto(ui), Ui.goto(ei);
      let mi = ei + Ri,
        li = ei,
        Gi = ei - ui,
        Ii = !!Wi.boundChange;
      for (let vi = !1;;) {
        let ui = ii.to + Gi - Ui.to,
          ei = ui || ii.endSide - Ui.endSide,
          Ri = ei < 0 ? ii.to + Gi : Ui.to,
          Si = Math.min(Ri, mi);
        if (ii.point || Ui.point ? (ii.point && Ui.point && cu(ii.point, Ui.point) && Lu(ii.activeForPoint(ii.to), Ui.activeForPoint(Ui.to)) || Wi.comparePoint(li, Si, ii.point, Ui.point), vi = !1) : (vi && Wi.boundChange(li), Si > li && !Lu(ii.active, Ui.active) && Wi.compareRange(li, Si, ii.active, Ui.active), Ii && Si < mi && (ui || ii.openEnd(Ri) != Ui.openEnd(Ri)) && (vi = !0)), Ri > mi) break;
        li = Ri, ei <= 0 && ii.next(), ei >= 0 && Ui.next()
      }
    }

    function Lu(ii, ui) {
      if (ii.length != ui.length) return !1;
      for (let Ui = 0; Ui < ii.length; Ui++)
        if (ii[Ui] != ui[Ui] && !cu(ii[Ui], ui[Ui])) return !1;
      return !0
    }

    function Cu(ii, ui) {
      for (let Ui = ui, ei = ii.length - 1; Ui < ei; Ui++) ii[Ui] = ii[Ui + 1];
      ii.pop()
    }

    function iU(ii, ui, Ui) {
      for (let ei = ii.length - 1; ei >= ui; ei--) ii[ei + 1] = ii[ei];
      ii[ui] = Ui
    }

    function uU(ii, ui) {
      let Ui = -1,
        ei = 1e9;
      for (let Ri = 0; Ri < ui.length; Ri++)(ui[Ri] - ei || ii[Ri].endSide - ii[Ui].endSide) < 0 && (Ui = Ri, ei = ui[Ri]);
      return Ui
    }

    function UU(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ii.length,
        ei = 0;
      for (let Ri = 0; Ri < Ui && Ri < ii.length;) 9 == ii.charCodeAt(Ri) ? (ei += ui - ei % ui, Ri++) : (ei++, Ri = gi(ii, Ri));
      return ei
    }

    function eU(ii, ui, Ui, ei) {
      for (let Ri = 0, Wi = 0;;) {
        if (Wi >= ui) return Ri;
        if (Ri == ii.length) break;
        Wi += 9 == ii.charCodeAt(Ri) ? Ui - Wi % Ui : 1, Ri = gi(ii, Ri)
      }
      return !0 === ei ? -1 : ii.length
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);