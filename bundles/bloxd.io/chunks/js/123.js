export const id = 123;
export const ids = [123];
export const modules = {
  8527: (ww, dw, xw) => {
    xw.d(dw, {
      $: () => hw,
      A: () => Sd,
      Ac: () => Kd,
      Bb: () => Ww,
      C: () => nw,
      Db: () => jw,
      E: () => Mw,
      Ec: () => gw,
      F: () => aw,
      Fb: () => Sw,
      Gc: () => dd,
      I: () => Wd,
      Ib: () => Jw,
      Ic: () => xd,
      Jb: () => fw,
      Kc: () => rw,
      Lb: () => Rw,
      M: () => Dw,
      Nc: () => lw,
      P: () => uw,
      Pb: () => ew,
      Qc: () => vd,
      Rb: () => Gw,
      Sb: () => zw,
      T: () => Od,
      Tb: () => Fw,
      Uc: () => Kw,
      Wc: () => Cd,
      X: () => tw,
      Xb: () => od,
      Y: () => qw,
      Zb: () => sd,
      b: () => Ew,
      bb: () => vw,
      bc: () => wd,
      dc: () => Zw,
      eb: () => Ow,
      f: () => yw,
      fc: () => Lw,
      h: () => Nw,
      hc: () => Xw,
      ib: () => sw,
      jb: () => ow,
      k: () => Pw,
      lc: () => pw,
      mb: () => Aw,
      n: () => Vw,
      nb: () => Hd,
      ob: () => bw,
      oc: () => Tw,
      p: () => Iw,
      qc: () => Qw,
      r: () => Yw,
      sb: () => mw,
      uc: () => kw,
      v: () => iw,
      w: () => Uw,
      wb: () => Hw,
      xb: () => Cw,
      xc: () => Bw
    });
    const sw = 42,
      Kw = 33.333333333333336,
      ow = {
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
      vw = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Ow = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Ww = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Sw = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Cw = {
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
      Hw = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      bw = 22,
      mw = {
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
      Dw = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      Yw = {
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
      tw = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      Mw = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      nw = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      Vw = {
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
      Iw = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      Nw = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      Pw = 16,
      yw = 524288,
      Ew = 1048576,
      fw = 8,
      Jw = 1,
      pw = {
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
      Tw = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      Uw = 6,
      iw = 1,
      aw = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Aw = {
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
      jw = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      hw = {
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
      qw = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      uw = 4,
      rw = 4,
      lw = 65535,
      kw = {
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
      Qw = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Rw = 88,
      zw = 0,
      ew = 24,
      Gw = 48,
      Fw = 80,
      Zw = {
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
      Xw = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Bw = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Lw = {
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
      gw = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      wd = 65535,
      dd = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      xd = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      sd = 2,
      Kd = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      od = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      vd = {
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
      Od = {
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
      Wd = {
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
      Sd = 8,
      Cd = {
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
      Hd = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  39785: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Sw,
      h: () => Cw,
      j: () => vw
    });
    var sw = xw(106),
      Kw = xw(850),
      ow = xw(6582);

    function vw(ww, dw, xw) {
      if ("webgpu" === ww) return xw ? ((0, sw.seedGpuVendor)(xw), {
        vendor: xw,
        renderer: ""
      }) : null;
      try {
        const xw = Hw(ww, dw);
        "webgl" === ww && xw && (0, Kw.y)(xw);
        const vw = null === xw || void 0 === xw ? void 0 : xw.getExtension("WEBGL_debug_renderer_info");
        if (xw && vw) {
          const ww = String(xw.getParameter(vw.UNMASKED_VENDOR_WEBGL)),
            dw = String(xw.getParameter(vw.UNMASKED_RENDERER_WEBGL));
          return (0, sw.seedGpuVendor)(ww), (0, Kw.E)(ww, dw), (0, ow.m)(dw), {
            vendor: ww,
            renderer: dw
          }
        }
        xw && (0, Kw.E)(String(xw.getParameter(xw.VENDOR)), String(xw.getParameter(xw.RENDERER)))
      } catch {}
      return (0, ow.u)(), null
    }
    const Ow = !0;
    let Ww = !1;

    function Sw(ww) {
      const dw = [];
      try {
        const xw = Hw("webgl", ww);
        if (xw) {
          const ww = xw.getExtension("WEBGL_debug_renderer_info"),
            sw = [xw.VENDOR, xw.RENDERER, ...ww ? [ww.UNMASKED_VENDOR_WEBGL, ww.UNMASKED_RENDERER_WEBGL] : []];
          dw.push(...sw.map((ww => String(xw.getParameter(ww)))))
        }
      } catch {}
      const xw = dw.join(" ");
      Ww = Ow && /PowerVR|Imagination/.test(xw) && xw.includes("ANGLE"), Ww && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function Cw() {
      return Ww
    }

    function Hw(ww, dw) {
      return "transferControlToOffscreen" in dw ? "webgl" === ww ? dw.getContext("webgl2") : dw.getContext("webgl") : dw.getContext("webgl2")
    }
  },
  39799: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Sw,
      g: () => bw,
      j: () => Hw
    });
    var sw = xw(1005),
      Kw = xw(6474),
      ow = xw(106),
      vw = xw(847),
      Ow = xw(1107);
    const Ww = new Set;

    function Sw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ww;
      if (Ow.h) return;
      const dw = (0, ow.pageOperatingSystem)();
      if ("android" !== dw && "windows" !== dw) return;
      if ("windows" === dw) {
        if ((0, Ow.d)("webgl_default")) return;
        return ww => "qualcomm" === (0, ow.normaliseGpuVendor)((0, vw.d)(ww).vendor)
      }
      const xw = (0, sw.v)();
      return null !== xw && ww.has(xw) ? ww => (0, sw.s)((0, vw.d)(ww).vendor, xw) : "compat" === (0, Kw.e)() ? function(ww) {
        if (null !== ww && Kw.b.has(ww)) return;
        return dw => {
          const {
            vendor: xw,
            architecture: Ow
          } = (0, vw.d)(dw);
          return null !== ww ? function(ww, dw) {
            return (0, sw.s)(ww, dw) || (0, sw.l)(ww, "") === dw
          }(xw, ww) : !Cw.has((0, ow.normaliseGpuVendor)(xw)) && !Kw.b.has((0, sw.l)(xw, Ow))
        }
      }(xw) : void 0
    }
    const Cw = new Set(["arm", "powervr"]);

    function Hw(ww, dw) {
      return "override" === ww ? () => !0 : dw()
    }
    async function bw() {
      try {
        const ww = Sw(),
          dw = navigator.gpu;
        if (void 0 === ww || void 0 === dw) return !1;
        const xw = await (0, vw.m)(dw, {
          seed: !1,
          compatibility: ww
        });
        return "string" !== typeof xw && xw.compatibility && !(0, vw.j)(xw.adapter)
      } catch (ww) {
        return console.error("WebGPU compatibility-mode adapter request failed.", ww), !1
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);