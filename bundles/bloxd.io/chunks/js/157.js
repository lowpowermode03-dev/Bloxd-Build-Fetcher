export const id = 157;
export const ids = [157, 710];
export const modules = {
  10585: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => dt
    });
    var kt = Bt(1977),
      St = Bt(1902),
      Nt = Bt(1452),
      gt = Bt(10592),
      Lt = Bt(10569),
      Yt = Bt(8176),
      Dt = Bt(1338);

    function dt() {
      const {
        t: tt
      } = (0, Nt.B)(), rt = (0, kt.useNavigatePreserveSearch)();
      return (0, Lt.b)(), (0, Dt.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, Dt.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, Dt.jsx)(St.e, {
            onClick: () => {
              rt(Yt.V)
            },
            children: tt("shaderPackListing:backToPacks")
          })
        }), (0, Dt.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: tt("shaderPackListing:publishTitle")
        }), (0, Dt.jsx)(gt.ShaderPackPublishForm, {
          existing: null,
          onPublished: tt => {
            rt((0, Yt._)(tt.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  10657: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      g: () => Nt
    });
    var kt = Bt(31);
    const St = "shaderPack";
    async function Nt() {
      var tt;
      let rt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (tt = await kt.e.getItem(St, rt)) && void 0 !== tt ? tt : null
    }
  },
  8279: (tt, rt, Bt) => {
    var kt = Bt(8287);

    function St() {}

    function Nt() {}
    Nt.resetWarningCache = St, tt.exports = function() {
      function tt(tt, rt, Bt, St, Nt, gt) {
        if (gt !== kt) {
          var Lt = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Lt.name = "Invariant Violation", Lt
        }
      }

      function rt() {
        return tt
      }
      tt.isRequired = tt;
      var Bt = {
        array: tt,
        bigint: tt,
        bool: tt,
        func: tt,
        number: tt,
        object: tt,
        string: tt,
        symbol: tt,
        any: tt,
        arrayOf: rt,
        element: tt,
        elementType: tt,
        instanceOf: rt,
        node: tt,
        objectOf: rt,
        oneOf: rt,
        oneOfType: rt,
        shape: rt,
        exact: rt,
        checkPropTypes: Nt,
        resetWarningCache: St
      };
      return Bt.PropTypes = Bt, Bt
    }
  },
  8271: (tt, rt, Bt) => {
    tt.exports = Bt(8279)()
  },
  8287: tt => {
    tt.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);