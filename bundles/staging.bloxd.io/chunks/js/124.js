export const id = 124;
export const ids = [124];
export const modules = {
  8532: (mm, xm, Qm) => {
    Qm.d(xm, {
      $: () => nm,
      B: () => um,
      Bb: () => Um,
      Cc: () => Hm,
      Db: () => cm,
      F: () => fm,
      Fc: () => xx,
      Hb: () => Tm,
      I: () => Yx,
      Jc: () => Qx,
      Kc: () => Em,
      L: () => bm,
      Lb: () => Sm,
      N: () => Im,
      Nb: () => Mm,
      Nc: () => Bm,
      P: () => gx,
      Qb: () => Wm,
      R: () => Dm,
      Rc: () => nx,
      Sb: () => jm,
      Tc: () => Xm,
      V: () => wm,
      Vb: () => im,
      Wc: () => cx,
      Yb: () => qm,
      Z: () => Nm,
      ac: () => Ox,
      b: () => om,
      bb: () => gm,
      bc: () => ax,
      e: () => km,
      eb: () => am,
      fc: () => mx,
      gb: () => Om,
      gc: () => zm,
      h: () => Am,
      i: () => Zm,
      ic: () => Rm,
      jc: () => Lm,
      kb: () => hm,
      m: () => tm,
      mb: () => Kx,
      mc: () => rm,
      n: () => Jm,
      nb: () => em,
      nc: () => dm,
      o: () => Vm,
      oc: () => lm,
      rb: () => Fm,
      rc: () => pm,
      s: () => Gm,
      t: () => sm,
      ub: () => ym,
      v: () => vx,
      vc: () => Cm,
      wb: () => Km,
      x: () => Pm,
      yb: () => Ym,
      zc: () => Xx
    });
    const am = 42,
      Xm = 33.333333333333336,
      Om = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31,
        NetDrainUs: 32,
        NetKeptStreak: 33,
        RenderSendsUs: 34,
        RenderPrepUs: 35,
        RenderDrawUs: 36,
        RenderEmitUs: 37,
        UploadBytes: 38,
        UploadImageBytes: 39,
        UploadLargestImage: 40,
        GrowthCopyBytes: 41
      },
      nm = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      gm = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Ym = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      cm = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Km = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256,
        PlaceWaitOut: 512,
        PlacedLateNear: 1024,
        PlacedLateFar: 2048
      },
      ym = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      em = 22,
      Fm = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13,
        WorldgenResults: 14,
        WorldgenWorkerMs: 15,
        WorldgenKept: 16,
        WorldgenReplaced: 17,
        RequestsWaiting: 18,
        OldestRequestMs: 19,
        ChunksWanted: 20,
        JobsQueued: 21
      },
      bm = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      Vm = {
        Block: 0,
        CanChange: 1,
        Rule: 2,
        Area: 3,
        Refused: 6,
        Capture: 12,
        Undos: 13,
        UndoAgeMs: 14,
        AltHeld: 15,
        BreakHeld: 16,
        Words: 17
      },
      Dm = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      um = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      Pm = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      tm = {
        Leaves: 1,
        SnowDrop: 2,
        SnowFlurry: 4,
        Ice: 8,
        Fireflies: 16,
        Water: 32,
        WaterDrip: 64,
        CrystalGlint: 128,
        OreGlint: 256
      },
      Jm = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      Am = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      Zm = 16,
      km = 524288,
      om = 1048576,
      Sm = 8,
      Tm = 1,
      rm = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6,
        Stale: 7,
        Audit: 8
      },
      dm = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      sm = 6,
      Gm = 1,
      fm = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      hm = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      Um = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Nm = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      wm = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Im = 4,
      Em = 4,
      Bm = 65535,
      pm = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      lm = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Mm = 88,
      im = 0,
      Wm = 24,
      jm = 48,
      qm = 80,
      zm = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      Lm = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Cm = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Rm = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      Hm = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      mx = 65535,
      xx = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Qx = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      ax = 2,
      Xx = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Ox = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      nx = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      gx = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      Yx = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      vx = 8,
      cx = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      Kx = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  39642: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => cm,
      g: () => Km,
      j: () => nm
    });
    var am = Qm(89),
      Xm = Qm(785),
      Om = Qm(6702);

    function nm(mm, xm, Qm) {
      if ("webgpu" === mm) return Qm ? ((0, am.seedGpuVendor)(Qm), {
        vendor: Qm,
        renderer: ""
      }) : null;
      try {
        const Qm = ym(mm, xm);
        "webgl" === mm && Qm && (0, Xm.C)(Qm);
        const nm = null === Qm || void 0 === Qm ? void 0 : Qm.getExtension("WEBGL_debug_renderer_info");
        if (Qm && nm) {
          const mm = String(Qm.getParameter(nm.UNMASKED_VENDOR_WEBGL)),
            xm = String(Qm.getParameter(nm.UNMASKED_RENDERER_WEBGL));
          return (0, am.seedGpuVendor)(mm), (0, Xm.F)(mm, xm), (0, Om.m)(xm), {
            vendor: mm,
            renderer: xm
          }
        }
        Qm && (0, Xm.F)(String(Qm.getParameter(Qm.VENDOR)), String(Qm.getParameter(Qm.RENDERER)))
      } catch {}
      return (0, Om.x)(), null
    }
    const gm = !0;
    let Ym = !1;

    function cm(mm) {
      const xm = [];
      try {
        const Qm = ym("webgl", mm);
        if (Qm) {
          const mm = Qm.getExtension("WEBGL_debug_renderer_info"),
            am = [Qm.VENDOR, Qm.RENDERER, ...mm ? [mm.UNMASKED_VENDOR_WEBGL, mm.UNMASKED_RENDERER_WEBGL] : []];
          xm.push(...am.map((mm => String(Qm.getParameter(mm)))))
        }
      } catch {}
      const Qm = xm.join(" ");
      Ym = gm && /PowerVR|Imagination/.test(Qm) && Qm.includes("ANGLE"), Ym && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function Km() {
      return Ym
    }

    function ym(mm, xm) {
      return "transferControlToOffscreen" in xm ? "webgl" === mm ? xm.getContext("webgl2") : xm.getContext("webgl") : xm.getContext("webgl2")
    }
  },
  39655: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => cm,
      d: () => em,
      f: () => ym
    });
    var am = Qm(941),
      Xm = Qm(6586),
      Om = Qm(89),
      nm = Qm(779),
      gm = Qm(1036);
    const Ym = new Set;

    function cm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ym;
      if (gm.e) return;
      const xm = (0, Om.pageOperatingSystem)();
      if ("android" !== xm && "windows" !== xm) return;
      if ("windows" === xm) {
        if ((0, gm.c)("webgl_default")) return;
        return mm => "qualcomm" === (0, Om.normaliseGpuVendor)((0, nm.b)(mm).vendor)
      }
      const Qm = (0, am.u)();
      return null !== Qm && mm.has(Qm) ? mm => (0, am.q)((0, nm.b)(mm).vendor, Qm) : "compat" === (0, Xm.h)() ? function(mm) {
        if (null !== mm && Xm.e.has(mm)) return;
        return xm => {
          const {
            vendor: Qm,
            architecture: gm
          } = (0, nm.b)(xm);
          return null !== mm ? function(mm, xm) {
            return (0, am.q)(mm, xm) || (0, am.j)(mm, "") === xm
          }(Qm, mm) : !Km.has((0, Om.normaliseGpuVendor)(Qm)) && !Xm.e.has((0, am.j)(Qm, gm))
        }
      }(Qm) : void 0
    }
    const Km = new Set(["arm", "powervr"]);

    function ym(mm, xm) {
      return "override" === mm ? () => !0 : xm()
    }
    async function em() {
      try {
        const mm = cm(),
          xm = navigator.gpu;
        if (void 0 === mm || void 0 === xm) return !1;
        const Qm = await (0, nm.p)(xm, {
          seed: !1,
          compatibility: mm
        });
        return "string" !== typeof Qm && Qm.compatibility && !(0, nm.i)(Qm.adapter)
      } catch (mm) {
        return console.error("WebGPU compatibility-mode adapter request failed.", mm), !1
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);