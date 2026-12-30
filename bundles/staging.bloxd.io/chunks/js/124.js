export const id = 124;
export const ids = [124];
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
  44455: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Yw,
      e: () => Vw,
      g: () => nw,
      h: () => tw
    });
    var sw = xw(17),
      Kw = xw(44460),
      ow = xw(42468),
      vw = xw(44466),
      Ow = xw(44449),
      Ww = xw(44471),
      Sw = xw(44487);

    function Cw(ww) {
      var dw, xw;
      const sw = (0, ow.i)();
      return sw ? null === (dw = (0, Kw.c)(sw.api, ww[0], ww[1], ww[2])) || void 0 === dw || null === (xw = dw.persisted) || void 0 === xw ? void 0 : xw.shared : void 0
    }

    function Hw(ww) {
      return `${ww[0]},${ww[1]},${ww[2]}`
    }
    const bw = new Map;
    let mw = null,
      Dw = 0;

    function Yw() {
      return Dw
    }

    function tw(ww) {
      const dw = null !== mw && mw.key === Hw(ww.pos) ? mw.type : null;
      if (null === dw) return ww;
      let xw = null;
      if ("Iron" === dw) {
        const {
          cachedPasskey: dw,
          ...sw
        } = Mw(ww.pos);
        xw = {
          uW: null !== dw && void 0 !== dw ? dw : [0, 0, 0, 0],
          ...sw
        }
      }
      return {
        ...ww,
        type: dw,
        ironChest: xw
      }
    }

    function Mw(ww) {
      const dw = Cw(ww),
        xw = null === dw || void 0 === dw ? void 0 : dw.ownerDbId,
        sw = function(ww) {
          var dw;
          let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cw(ww);
          const sw = Hw(ww),
            Kw = bw.get(sw);
          return Kw ? Kw.lastOpened < (null !== (dw = null === xw || void 0 === xw ? void 0 : xw.passkeyLastUpdated) && void 0 !== dw ? dw : 0) ? (bw.delete(sw), null) : [...Kw.uW] : null
        }(ww, dw);
      return void 0 === xw ? {
        cachedPasskey: sw
      } : {
        ownerDbId: xw,
        cachedPasskey: sw
      }
    }(0, Sw.l)(vw.b, (ww => {
      const dw = (0, Ww.d)(vw.b, ww);
      if (!(0, Ww.b)(dw) || dw.Dv) return;
      if (Dw++, !dw.Sv || null === dw.bv) return void(mw = null);
      const xw = Hw(dw.bv);
      mw = {
        key: xw,
        type: dw.Hv
      }, null !== dw.mv && bw.set(xw, {
        uW: [...dw.mv],
        lastOpened: Date.now()
      })
    })), (0, Sw.h)((() => {
      bw.clear(), mw = null, Dw++
    })), (0, Sw.j)((() => {
      sw.m.Mb("gameConnectionResumed"), null !== mw && (mw = null, Dw++, sw.m.Mb("chestToggleFromServer", !1, !0))
    }));
    const nw = {
        boardEditRequested: {
          watch: ww => (0, sw.q)("EditBoard", (dw => {
            let {
              pos: xw
            } = dw;
            if (null === xw) return void ww(null);
            const sw = (0, ow.i)(),
              Kw = (0, ow.w)();
            sw && Kw && ww(Kw.readBoardToEdit(sw.api, sw.chunks, xw))
          }))
        },
        ironChestOpenRequested: {
          watch: ww => (0, sw.q)("OpenIronChest", (dw => {
            let {
              pos: xw
            } = dw;
            ww(function(ww) {
              return {
                pos: ww,
                ...Mw(ww)
              }
            }(xw))
          }))
        }
      },
      Vw = {
        writeOnBoard(ww) {
          var dw;
          let {
            pos: xw,
            text: sw,
            bS: Kw,
            textSize: vw
          } = ww;
          null === (dw = (0, ow.i)()) || void 0 === dw || dw.send(Ow.e.UpdateBoard, (0, Ow.hb)({
            CS: xw,
            HS: sw,
            bS: Kw,
            mS: vw
          }))
        },
        writeBook(ww) {
          var dw;
          let {
            pages: xw,
            title: sw,
            published: Kw
          } = ww;
          null === (dw = (0, ow.i)()) || void 0 === dw || dw.send(Ow.e.UpdateBook, (0, Ow.lb)({
            JO: xw,
            pO: sw,
            UO: Kw
          }))
        },
        writeNameTag(ww) {
          var dw;
          null === (dw = (0, ow.i)()) || void 0 === dw || dw.send(Ow.e.UpdateNameTag, ww)
        },
        setCustomLobbyBlock(ww) {
          let {
            pos: dw,
            blockName: xw
          } = ww;
          const sw = (0, ow.w)(),
            Kw = (0, ow.i)();
          sw && Kw && Kw.send(Ow.e.SetCustomLobbyBlock, (0, Ow.Q)({
            eW: sw.blockIdOf(xw),
            zW: dw
          }))
        }
      }
  },
  44498: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Hw,
      c: () => vw,
      g: () => Cw
    });
    var sw = xw(44435),
      Kw = xw(8507),
      ow = xw(42468);

    function vw() {
      var ww;
      const dw = null === (ww = (0, ow.i)()) || void 0 === ww ? void 0 : ww.api.localId;
      return void 0 === dw || dw === sw.nd ? null : String(dw)
    }
    const Ow = new Set;
    let Ww = null;

    function Sw() {
      const ww = (0, ow.i)();
      if (null === ww) return;
      let dw = null;
      for (const sw of Ow) try {
        sw.follow(ww)
      } catch (xw) {
        dw ??= {
          error: xw
        }
      }
      if (null !== dw) throw dw.error
    }

    function Cw(ww) {
      let dw = null,
        xw = null,
        sw = !1;
      const vw = {
        follow(Kw) {
          if (sw || Kw === dw) return;
          const ow = xw;
          if (dw = Kw, xw = null, null === ow || void 0 === ow || ow(), sw) return;
          const vw = ww(Kw);
          sw ? vw() : xw = vw
        }
      };
      Ow.add(vw), Ww ??= (0, Kw.v)(Sw);
      const Cw = () => {
          var ww;
          (sw = !0, Ow.delete(vw), 0 === Ow.size) && (null === (ww = Ww) || void 0 === ww || ww(), Ww = null);
          const Kw = xw;
          dw = null, xw = null, null === Kw || void 0 === Kw || Kw()
        },
        Hw = (0, ow.i)();
      if (null !== Hw) try {
        vw.follow(Hw)
      } catch (bw) {
        throw Cw(), bw
      }
      return Cw
    }

    function Hw(ww, dw, xw) {
      return {
        current: () => {
          const xw = (0, ow.i)();
          return null === xw ? dw : ww(xw)()
        },
        watch: dw => Cw((sw => {
          const Kw = ww(sw);
          let ow = Kw();
          return dw(ow), xw((() => {
            const ww = Kw();
            ww !== ow && (ow = ww, dw(ww))
          }))
        }))
      }
    }
  },
  44493: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Sw
    });
    var sw = xw(42468),
      Kw = xw(44498),
      ow = xw(44507);

    function vw() {
      var ww, dw;
      return null !== (ww = null === (dw = (0, sw.i)()) || void 0 === dw ? void 0 : dw.itemBridgeSources) && void 0 !== ww ? ww : ow.b
    }

    function Ow(ww) {
      return {
        current: () => vw().states[ww].current(),
        watch: dw => (0, Kw.g)((xw => {
          const sw = xw.itemBridgeSources.states[ww];
          return dw(sw.current()), sw.watch(dw)
        }))
      }
    }

    function Ww(ww) {
      return {
        watch: dw => (0, Kw.g)((xw => xw.itemBridgeSources.events[ww].watch(dw)))
      }
    }
    const Sw = {
      states: {
        inventory: Ow("inventory"),
        hotbar: Ow("hotbar"),
        crafting: Ow("crafting"),
        heldItemAim: Ow("heldItemAim")
      },
      events: {
        hotbarSlotRequested: Ww("hotbarSlotRequested"),
        hotbarScrolled: Ww("hotbarScrolled"),
        numberKeyPressed: Ww("numberKeyPressed"),
        inventoryDropRequested: Ww("inventoryDropRequested"),
        chestToggled: Ww("chestToggled"),
        chestRefreshed: Ww("chestRefreshed"),
        inventorySynced: Ww("inventorySynced"),
        enchantingTableOpened: Ww("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: ww => vw().commands.selectHotbarSlot(ww),
        removeInventoryItem: ww => vw().commands.removeInventoryItem(ww),
        swapInventorySlots: ww => vw().commands.swapInventorySlots(ww),
        moveInventoryItem: ww => vw().commands.moveInventoryItem(ww),
        quickMoveInventoryItem: ww => vw().commands.quickMoveInventoryItem(ww),
        closeChest: ww => vw().commands.closeChest(ww),
        focusCrafting: ww => vw().commands.focusCrafting(ww),
        craftRecipe: ww => vw().commands.craftRecipe(ww),
        salvageItem: ww => vw().commands.salvageItem(ww),
        enchantItem: ww => vw().commands.enchantItem(ww)
      },
      queries: {
        enchantingOffer: ww => vw().queries.enchantingOffer(ww)
      }
    }
  },
  44441: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => fw,
      e: () => Ew,
      h: () => Jw,
      i: () => yw,
      m: () => Nw
    });
    var sw = xw(44519),
      Kw = xw(801),
      ow = xw(2849),
      vw = xw(2864),
      Ow = xw(6864),
      Ww = xw(42978),
      Sw = xw(1847),
      Cw = xw(42468),
      Hw = xw(8301),
      bw = xw(4964),
      mw = xw(44449),
      Dw = xw(44455),
      Yw = xw(44493);
    let tw = null;

    function Mw(ww) {
      const dw = new Map,
        xw = xw => {
          if ("string" !== typeof xw) return;
          let sw = dw.get(xw);
          return void 0 === sw && (sw = ww(xw), void 0 !== sw && dw.set(xw, sw)), sw
        };
      return new Proxy({}, {
        get: (ww, dw) => xw(dw),
        has: (ww, dw) => void 0 !== xw(dw)
      })
    }

    function nw(ww) {
      const dw = (0, Ow.d)(ww);
      return void 0 !== dw && (0, Ow.e)(dw) === ww
    }

    function Vw(ww) {
      var dw;
      const xw = null === (dw = (0, Cw.i)()) || void 0 === dw ? void 0 : dw.tables;
      if (void 0 === xw || !nw(ww)) return;
      const sw = {
          displayName: xw.getDisplayName(ww)
        },
        Kw = xw.getItemStat(ww, "description");
      void 0 !== Kw && null !== Kw && (sw.description = Kw);
      const {
        rootName: ow
      } = xw.getMetaInfo(ww);
      ow !== ww && (sw.rootName = ow);
      const vw = xw.getItemStat(ww, "armourReduction");
      return void 0 !== vw && null !== vw && (sw.armourReduction = vw), sw
    }(0, Cw.x)((ww => {
      tw = ww
    }));
    const Iw = (0, vw.g)("DisplayName", "Description");

    function Nw() {
      return Boolean(ow.c.get("useInventory") && ow.c.get("useFullInventory"))
    }
    let Pw = null;
    const yw = {
        inventory: function() {
          const ww = Yw.d.states.inventory;
          let dw = null;
          const xw = ww => {
            var xw;
            return null === ww.chest ? ww : ((null === (xw = dw) || void 0 === xw ? void 0 : xw.from) === ww && dw.chestVersion === (0, Dw.d)() || (dw = {
              from: ww,
              chestVersion: (0, Dw.d)(),
              view: {
                ...ww,
                chest: (0, Dw.h)(ww.chest)
              }
            }), dw.view)
          };
          return {
            current: () => xw(ww.current()),
            watch: dw => ww.watch((ww => {
              dw(xw(ww))
            }))
          }
        }(),
        crafting: Yw.d.states.crafting,
        stationItems: {
          current() {
            var ww;
            return (null === (ww = Pw) || void 0 === ww ? void 0 : ww.namesVersion) !== (0, Ow.f)() && (Pw = {
              namesVersion: (0, Ow.f)(),
              items: {
                enchantable: Mw((ww => {
                  const dw = (0, Ow.d)(ww);
                  return void 0 !== dw && null !== tw && tw.enchantmentPerksOf(dw).length > 0 || void 0
                })),
                salvageable: Mw((ww => !(!nw(ww) || null === (0, Ww.c)(ww)) || void 0))
              }
            }), Pw.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let ww = null;
          const dw = () => {
            var dw;
            return (null === (dw = ww) || void 0 === dw ? void 0 : dw.namesVersion) !== (0, Ow.f)() && (ww = {
              namesVersion: (0, Ow.f)(),
              infos: Mw(Vw)
            }), ww.infos
          };
          return {
            current: dw,
            watch: xw => (0, vw.q)((sw => {
              sw.some(Iw) && (ww = null, xw(dw()))
            }))
          }
        }(),
        creativeVisibility: (0, vw.l)((function() {
          const ww = {};
          for (const Kw of null !== (dw = null === (xw = tw) || void 0 === xw ? void 0 : xw.creativeItemIds()) && void 0 !== dw ? dw : []) {
            var dw, xw, vw, Ww;
            const Sw = (0, Ow.e)(Kw);
            if (void 0 === Sw) continue;
            const Cw = null !== (vw = ow.c.get((0, sw.f)(Sw, "showInCreativeInven"))) && void 0 !== vw ? vw : null === (Ww = tw) || void 0 === Ww ? void 0 : Ww.showInCreativeInvenOf(Kw);
            "boolean" === typeof Cw && (ww[Sw] = Cw)
          }
          return {
            publicLobby: (0, Kw.D)((0, Sw.e)().lobbyName),
            shownInGame: ww
          }
        }), ["connectedGameChanged"], (0, vw.g)("ShowInCreativeInven")),
        fullInventory: (0, vw.l)(Nw, [], (0, vw.j)("useInventory", "useFullInventory"))
      },
      Ew = {
        inventoryDropRequested: Yw.d.events.inventoryDropRequested,
        chestToggled: Yw.d.events.chestToggled,
        chestRefreshed: Yw.d.events.chestRefreshed,
        inventorySynced: Yw.d.events.inventorySynced,
        enchantingTableOpened: Yw.d.events.enchantingTableOpened
      },
      fw = {
        removeInventoryItem: Yw.d.commands.removeInventoryItem,
        swapInventorySlots: Yw.d.commands.swapInventorySlots,
        moveInventoryItem: Yw.d.commands.moveInventoryItem,
        quickMoveInventoryItem: Yw.d.commands.quickMoveInventoryItem,
        closeChest: Yw.d.commands.closeChest,
        setInventoryOpen(ww) {
          (0, Hw.j)(bw.v.InventoryOpen, ww ? bw.v.InventoryOpen : 0)
        },
        focusCrafting: Yw.d.commands.focusCrafting,
        craftRecipe: Yw.d.commands.craftRecipe,
        salvageItem: Yw.d.commands.salvageItem,
        enchantItem: Yw.d.commands.enchantItem,
        changeIronChestPasskey(ww) {
          var dw;
          let {
            pos: xw,
            uW: sw
          } = ww;
          null === (dw = (0, Cw.i)()) || void 0 === dw || dw.send(mw.e.ChangeIronChestPasskey, (0, mw.j)({
            bv: xw,
            uW: sw
          }))
        },
        openIronChest(ww) {
          var dw;
          let {
            pos: xw,
            uW: sw
          } = ww;
          null === (dw = (0, Cw.i)()) || void 0 === dw || dw.send(mw.e.OpenIronChest, (0, mw.I)({
            bv: xw,
            uW: sw
          }))
        }
      },
      Jw = {
        enchantingOffer: Yw.d.queries.enchantingOffer
      }
  },
  44460: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Sw,
      f: () => Ww,
      h: () => Ow
    });
    var sw = xw(1635),
      Kw = xw(44435);
    const ow = new TextDecoder,
      vw = new TextEncoder;

    function Ow(ww, dw) {
      const xw = ww.queries.entityName(dw);
      if (xw === Kw.Qc) return;
      const vw = ww.memoryData(ww.scratch(), 4 + xw, 4, "entity_name's answer");
      if (!vw) return;
      const Ow = vw.getUint32(0, !0),
        Ww = ow.decode(new Uint8Array(vw.buffer, vw.byteOffset + 4, xw));
      return (0, sw.d)(Ww, !1, Ow === Kw.ge ? null : Ow)
    }

    function Ww(ww, dw, xw) {
      const sw = vw.encode(xw);
      if (sw.length > Kw.Fb) return !1;
      const ow = ww.memoryView(Uint8Array, ww.scratch(), sw.length, "has_effect's name");
      return !!ow && (ow.set(sw), 1 === ww.queries.hasEffect(dw, sw.length))
    }

    function Sw(ww, dw, xw, sw) {
      const vw = ww.queries.blockData(dw, xw, sw);
      if (vw === Kw.Qc) return;
      const Ow = ww.memoryView(Uint8Array, ww.scratch(), vw, "block_data's answer");
      return Ow ? JSON.parse(ow.decode(Ow)) : void 0
    }
  },
  42417: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw,
      f: () => Cw,
      i: () => vw,
      m: () => Kw,
      q: () => Ow,
      r: () => Sw
    });
    class sw extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Kw(ww) {
      return ww instanceof RangeError && /call stack/i.test(ww.message) || ww instanceof Error && "InternalError" === ww.name && /recursion/i.test(ww.message)
    }
    const ow = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function vw(ww) {
      var dw;
      return ww instanceof WebAssembly.RuntimeError || ww instanceof sw || Kw(ww) && ow.test(null !== (dw = ww.stack) && void 0 !== dw ? dw : "")
    }

    function Ow(ww, dw) {
      if (vw(ww)) throw ww;
      console.error(dw, ww)
    }

    function Ww(ww, dw, xw, Kw, ow) {
      if (dw % Kw !== 0 || dw + xw > ww.byteLength) throw new sw(`${ow}: ${xw} bytes at ${dw}, ${Kw}-aligned, outside ${ww.byteLength} bytes of memory`)
    }

    function Sw(ww, dw, xw, sw, Kw) {
      return 0 === xw ? null : (Ww(dw, xw, sw * ww.BYTES_PER_ELEMENT, ww.BYTES_PER_ELEMENT, Kw), new ww(dw, xw, sw))
    }

    function Cw(ww, dw, xw, sw, Kw) {
      return 0 === dw ? null : (Ww(ww, dw, xw, sw, Kw), new DataView(ww, dw, xw))
    }
  },
  42468: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => Dw,
      c: () => sw,
      f: () => Mw,
      i: () => Yw,
      m: () => tw,
      o: () => bw,
      s: () => mw,
      w: () => Cw,
      x: () => Hw
    });
    class sw extends Error {
      constructor(ww) {
        super(`the join's code did not load: ${ww instanceof Error?ww.message:String(ww)}`, {
          cause: ww
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ww || void 0 === ww ? void 0 : ww.request
      }
    }
    let Kw = null,
      ow = null,
      vw = null;
    const Ow = [];
    let Ww = null;

    function Sw(ww, dw) {
      try {
        ww(dw)
      } catch (xw) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", xw)
      }
    }

    function Cw() {
      return Ww
    }

    function Hw(ww) {
      null === Ww ? Ow.push(ww) : Sw(ww, Ww)
    }

    function bw(ww) {
      return Kw ??= Promise.all([xw.e(102), xw.e(139), xw.e(227), xw.e(106), xw.e(265), xw.e(308), xw.e(166), xw.e(291), xw.e(136), xw.e(347), xw.e(348), xw.e(312), xw.e(111), xw.e(113), xw.e(290), xw.e(170), xw.e(269), xw.e(60), xw.e(127), xw.e(349), xw.e(335), xw.e(322), xw.e(307), xw.e(82)]).then((() => xw(45825))).then((dw => {
        dw.loadAudio(ww), Ww = dw;
        for (const ww of Ow.splice(0)) Sw(ww, dw);
        return dw
      })).catch((ww => {
        throw Kw = null, ww
      })), Kw
    }
    async function mw(ww, dw) {
      try {
        const xw = await bw(ww);
        await xw.loadClientGame(dw)
      } catch (xw) {
        throw new sw(xw)
      }
    }

    function Dw(ww, dw) {
      ow = {
        running: ww,
        shell: dw
      }
    }

    function Yw() {
      return vw
    }
    async function tw(ww) {
      const dw = ow;
      if ((null === dw || void 0 === dw ? void 0 : dw.running) !== ww) throw new Error("the core's session has ended");
      const xw = await bw(dw.shell.audio).catch((ww => {
        throw new sw(ww)
      }));
      if (null !== vw) return vw;
      if (ow !== dw || ww.isStopped) throw new Error("the core stopped while the game code loaded");
      if (vw = xw.startGameHost(ww, dw.shell), null === vw) throw new Error("the core's shared tables didn't read, so the game can't start");
      return vw
    }

    function Mw() {
      null !== vw && (null !== Ww ? Ww.endGameHost(vw) : vw.closeGame()), vw = null, ow = null
    }
  },
  44519: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      f: () => Ow
    });
    var sw = xw(161),
      Kw = xw(10473);
    const ow = new Set(Kw.n),
      vw = new Map;

    function Ow(ww, dw) {
      let xw = vw.get(dw);
      void 0 === xw && (xw = new Map, vw.set(dw, xw));
      let Kw = xw.get(ww);
      return void 0 === Kw && (Kw = `${ww}${(0,sw.p)(dw)}`, xw.set(ww, Kw)), Kw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);