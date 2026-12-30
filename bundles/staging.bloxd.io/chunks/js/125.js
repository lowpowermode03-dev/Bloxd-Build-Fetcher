export const id = 125;
export const ids = [125];
export const modules = {
  8578: (DD, ED, aD) => {
    aD.d(ED, {
      $: () => TD,
      Ab: () => uD,
      B: () => VD,
      Bc: () => iD,
      C: () => rD,
      Cb: () => ID,
      Dc: () => xD,
      E: () => vE,
      Ec: () => gD,
      F: () => CD,
      Fb: () => nD,
      Gc: () => cE,
      Ib: () => BD,
      Ic: () => OD,
      J: () => XD,
      Lb: () => sD,
      Mc: () => DE,
      N: () => TE,
      Oc: () => EE,
      Pb: () => GD,
      Q: () => jD,
      Rb: () => ND,
      Rc: () => oD,
      Tc: () => LD,
      U: () => RD,
      Vb: () => zD,
      Wc: () => kE,
      Y: () => JD,
      Yb: () => lD,
      _b: () => hD,
      _c: () => mD,
      bc: () => fD,
      bd: () => sE,
      c: () => PD,
      db: () => vD,
      ec: () => YD,
      g: () => AD,
      gc: () => mE,
      hb: () => cD,
      hc: () => aE,
      i: () => wD,
      j: () => MD,
      kc: () => dD,
      lb: () => kD,
      mc: () => UD,
      n: () => bD,
      o: () => WD,
      p: () => FD,
      pb: () => qD,
      pc: () => ZD,
      q: () => QD,
      qb: () => IE,
      sb: () => yD,
      sc: () => pD,
      t: () => HD,
      vc: () => tD,
      wb: () => SD,
      x: () => nE,
      yc: () => KD,
      z: () => eD
    });
    const cD = 42,
      mD = 33.333333333333336,
      kD = {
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
      TD = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      vD = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      nD = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      sD = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      ID = {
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
      uD = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      yD = 22,
      SD = {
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
      CD = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      FD = {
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
      jD = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      VD = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      eD = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      bD = {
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
      WD = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      wD = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      MD = 16,
      AD = 524288,
      PD = 1048576,
      ND = 8,
      GD = 1,
      tD = {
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
      KD = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      HD = 6,
      QD = 1,
      rD = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      qD = {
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
      BD = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      JD = {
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
      RD = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      XD = 4,
      oD = 4,
      LD = 65535,
      xD = {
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
      iD = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      zD = 88,
      fD = 0,
      lD = 24,
      hD = 48,
      YD = 80,
      UD = {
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
      pD = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      gD = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      ZD = {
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
      OD = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      dD = 65535,
      DE = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      EE = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      aE = 2,
      cE = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      mE = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      kE = {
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
      TE = {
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
      vE = {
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
      nE = 8,
      sE = {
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
      IE = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  44766: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => FD,
      e: () => bD,
      g: () => eD,
      h: () => jD
    });
    var cD = aD(28),
      mD = aD(44772),
      kD = aD(42683),
      TD = aD(44781),
      vD = aD(44758),
      nD = aD(44790),
      sD = aD(44804);

    function ID(DD) {
      var ED, aD;
      const cD = (0, kD.e)();
      return cD ? null === (ED = (0, mD.d)(cD.api, DD[0], DD[1], DD[2])) || void 0 === ED || null === (aD = ED.persisted) || void 0 === aD ? void 0 : aD.shared : void 0
    }

    function uD(DD) {
      return `${DD[0]},${DD[1]},${DD[2]}`
    }
    const yD = new Map;
    let SD = null,
      CD = 0;

    function FD() {
      return CD
    }

    function jD(DD) {
      const ED = null !== SD && SD.key === uD(DD.pos) ? SD.type : null;
      if (null === ED) return DD;
      let aD = null;
      if ("Iron" === ED) {
        const {
          cachedPasskey: ED,
          ...cD
        } = VD(DD.pos);
        aD = {
          Rv: null !== ED && void 0 !== ED ? ED : [0, 0, 0, 0],
          ...cD
        }
      }
      return {
        ...DD,
        type: ED,
        ironChest: aD
      }
    }

    function VD(DD) {
      const ED = ID(DD),
        aD = null === ED || void 0 === ED ? void 0 : ED.ownerDbId,
        cD = function(DD) {
          var ED;
          let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ID(DD);
          const cD = uD(DD),
            mD = yD.get(cD);
          return mD ? mD.lastOpened < (null !== (ED = null === aD || void 0 === aD ? void 0 : aD.passkeyLastUpdated) && void 0 !== ED ? ED : 0) ? (yD.delete(cD), null) : [...mD.Rv] : null
        }(DD, ED);
      return void 0 === aD ? {
        cachedPasskey: cD
      } : {
        ownerDbId: aD,
        cachedPasskey: cD
      }
    }(0, sD.j)(TD.b, (DD => {
      const ED = (0, nD.f)(TD.b, DD);
      if (!(0, nD.d)(ED) || ED.wa) return;
      if (CD++, !ED.ja || null === ED.ba) return void(SD = null);
      const aD = uD(ED.ba);
      SD = {
        key: aD,
        type: ED.ea
      }, null !== ED.Wa && yD.set(aD, {
        Rv: [...ED.Wa],
        lastOpened: Date.now()
      })
    })), (0, sD.e)((() => {
      yD.clear(), SD = null, CD++
    })), (0, sD.f)((() => {
      cD.l.Ou("gameConnectionResumed"), null !== SD && (SD = null, CD++, cD.l.Ou("chestToggleFromServer", !1, !0))
    }));
    const eD = {
        boardEditRequested: {
          watch: DD => (0, cD.m)("EditBoard", (ED => {
            let {
              pos: aD
            } = ED;
            if (null === aD) return void DD(null);
            const cD = (0, kD.e)(),
              mD = (0, kD.r)();
            cD && mD && DD(mD.readBoardToEdit(cD.api, cD.chunks, aD))
          }))
        },
        ironChestOpenRequested: {
          watch: DD => (0, cD.m)("OpenIronChest", (ED => {
            let {
              pos: aD
            } = ED;
            DD(function(DD) {
              return {
                pos: DD,
                ...VD(DD)
              }
            }(aD))
          }))
        }
      },
      bD = {
        writeOnBoard(DD) {
          var ED;
          let {
            pos: aD,
            text: cD,
            RT: mD,
            textSize: TD
          } = DD;
          null === (ED = (0, kD.e)()) || void 0 === ED || ED.send(vD.b.UpdateBoard, (0, vD.Z)({
            qT: aD,
            JT: cD,
            RT: mD,
            XT: TD
          }))
        },
        writeBook(DD) {
          var ED;
          let {
            pages: aD,
            title: cD,
            published: mD
          } = DD;
          null === (ED = (0, kD.e)()) || void 0 === ED || ED.send(vD.b.UpdateBook, (0, vD.$)({
            iu: aD,
            zu: cD,
            fu: mD
          }))
        },
        writeNameTag(DD) {
          var ED;
          null === (ED = (0, kD.e)()) || void 0 === ED || ED.send(vD.b.UpdateNameTag, DD)
        },
        setCustomLobbyBlock(DD) {
          let {
            pos: ED,
            blockName: aD
          } = DD;
          const cD = (0, kD.r)(),
            mD = (0, kD.e)();
          cD && mD && mD.send(vD.b.SetCustomLobbyBlock, (0, vD.P)({
            Ln: cD.blockIdOf(aD),
            Xn: ED
          }))
        }
      }
  },
  44811: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => uD,
      g: () => TD,
      k: () => ID
    });
    var cD = aD(44745),
      mD = aD(8559),
      kD = aD(42683);

    function TD() {
      var DD;
      const ED = null === (DD = (0, kD.e)()) || void 0 === DD ? void 0 : DD.api.localId;
      return void 0 === ED || ED === cD.Oc ? null : String(ED)
    }
    const vD = new Set;
    let nD = null;

    function sD() {
      const DD = (0, kD.e)();
      if (null === DD) return;
      let ED = null;
      for (const cD of vD) try {
        cD.follow(DD)
      } catch (aD) {
        ED ??= {
          error: aD
        }
      }
      if (null !== ED) throw ED.error
    }

    function ID(DD) {
      let ED = null,
        aD = null,
        cD = !1;
      const TD = {
        follow(mD) {
          if (cD || mD === ED) return;
          const kD = aD;
          if (ED = mD, aD = null, null === kD || void 0 === kD || kD(), cD) return;
          const TD = DD(mD);
          cD ? TD() : aD = TD
        }
      };
      vD.add(TD), nD ??= (0, mD.w)(sD);
      const ID = () => {
          var DD;
          (cD = !0, vD.delete(TD), 0 === vD.size) && (null === (DD = nD) || void 0 === DD || DD(), nD = null);
          const mD = aD;
          ED = null, aD = null, null === mD || void 0 === mD || mD()
        },
        uD = (0, kD.e)();
      if (null !== uD) try {
        TD.follow(uD)
      } catch (yD) {
        throw ID(), yD
      }
      return ID
    }

    function uD(DD, ED, aD) {
      return {
        current: () => {
          const aD = (0, kD.e)();
          return null === aD ? ED : DD(aD)()
        },
        watch: ED => ID((cD => {
          const mD = DD(cD);
          let kD = mD();
          return ED(kD), aD((() => {
            const DD = mD();
            DD !== kD && (kD = DD, ED(DD))
          }))
        }))
      }
    }
  },
  44806: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => sD
    });
    var cD = aD(42683),
      mD = aD(44811),
      kD = aD(44817);

    function TD() {
      var DD, ED;
      return null !== (DD = null === (ED = (0, cD.e)()) || void 0 === ED ? void 0 : ED.itemBridgeSources) && void 0 !== DD ? DD : kD.b
    }

    function vD(DD) {
      return {
        current: () => TD().states[DD].current(),
        watch: ED => (0, mD.k)((aD => {
          const cD = aD.itemBridgeSources.states[DD];
          return ED(cD.current()), cD.watch(ED)
        }))
      }
    }

    function nD(DD) {
      return {
        watch: ED => (0, mD.k)((aD => aD.itemBridgeSources.events[DD].watch(ED)))
      }
    }
    const sD = {
      states: {
        inventory: vD("inventory"),
        hotbar: vD("hotbar"),
        crafting: vD("crafting"),
        heldItemAim: vD("heldItemAim")
      },
      events: {
        hotbarSlotRequested: nD("hotbarSlotRequested"),
        hotbarScrolled: nD("hotbarScrolled"),
        numberKeyPressed: nD("numberKeyPressed"),
        inventoryDropRequested: nD("inventoryDropRequested"),
        chestToggled: nD("chestToggled"),
        chestRefreshed: nD("chestRefreshed"),
        inventorySynced: nD("inventorySynced"),
        enchantingTableOpened: nD("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: DD => TD().commands.selectHotbarSlot(DD),
        removeInventoryItem: DD => TD().commands.removeInventoryItem(DD),
        swapInventorySlots: DD => TD().commands.swapInventorySlots(DD),
        moveInventoryItem: DD => TD().commands.moveInventoryItem(DD),
        quickMoveInventoryItem: DD => TD().commands.quickMoveInventoryItem(DD),
        closeChest: DD => TD().commands.closeChest(DD),
        focusCrafting: DD => TD().commands.focusCrafting(DD),
        craftRecipe: DD => TD().commands.craftRecipe(DD),
        salvageItem: DD => TD().commands.salvageItem(DD),
        enchantItem: DD => TD().commands.enchantItem(DD)
      },
      queries: {
        enchantingOffer: DD => TD().queries.enchantingOffer(DD)
      }
    }
  },
  44750: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => ND,
      f: () => PD,
      h: () => GD,
      k: () => AD,
      m: () => wD
    });
    var cD = aD(44833),
      mD = aD(715),
      kD = aD(2797),
      TD = aD(2808),
      vD = aD(6974),
      nD = aD(43220),
      sD = aD(1815),
      ID = aD(42683),
      uD = aD(8351),
      yD = aD(4936),
      SD = aD(44758),
      CD = aD(44766),
      FD = aD(44806);
    let jD = null;

    function VD(DD) {
      const ED = new Map,
        aD = aD => {
          if ("string" !== typeof aD) return;
          let cD = ED.get(aD);
          return void 0 === cD && (cD = DD(aD), void 0 !== cD && ED.set(aD, cD)), cD
        };
      return new Proxy({}, {
        get: (DD, ED) => aD(ED),
        has: (DD, ED) => void 0 !== aD(ED)
      })
    }

    function eD(DD) {
      const ED = (0, vD.d)(DD);
      return void 0 !== ED && (0, vD.e)(ED) === DD
    }

    function bD(DD) {
      var ED;
      const aD = null === (ED = (0, ID.e)()) || void 0 === ED ? void 0 : ED.tables;
      if (void 0 === aD || !eD(DD)) return;
      const cD = {
          displayName: aD.getDisplayName(DD)
        },
        mD = aD.getItemStat(DD, "description");
      void 0 !== mD && null !== mD && (cD.description = mD);
      const {
        rootName: kD
      } = aD.getMetaInfo(DD);
      kD !== DD && (cD.rootName = kD);
      const TD = aD.getItemStat(DD, "armourReduction");
      return void 0 !== TD && null !== TD && (cD.armourReduction = TD), cD
    }(0, ID.s)((DD => {
      jD = DD
    }));
    const WD = (0, TD.d)("DisplayName", "Description");

    function wD() {
      return Boolean(kD.e.get("useInventory") && kD.e.get("useFullInventory"))
    }
    let MD = null;
    const AD = {
        inventory: function() {
          const DD = FD.b.states.inventory;
          let ED = null;
          const aD = DD => {
            var aD;
            return null === DD.chest ? DD : ((null === (aD = ED) || void 0 === aD ? void 0 : aD.from) === DD && ED.chestVersion === (0, CD.d)() || (ED = {
              from: DD,
              chestVersion: (0, CD.d)(),
              view: {
                ...DD,
                chest: (0, CD.h)(DD.chest)
              }
            }), ED.view)
          };
          return {
            current: () => aD(DD.current()),
            watch: ED => DD.watch((DD => {
              ED(aD(DD))
            }))
          }
        }(),
        crafting: FD.b.states.crafting,
        stationItems: {
          current() {
            var DD;
            return (null === (DD = MD) || void 0 === DD ? void 0 : DD.namesVersion) !== (0, vD.i)() && (MD = {
              namesVersion: (0, vD.i)(),
              items: {
                enchantable: VD((DD => {
                  const ED = (0, vD.d)(DD);
                  return void 0 !== ED && null !== jD && jD.enchantmentPerksOf(ED).length > 0 || void 0
                })),
                salvageable: VD((DD => !(!eD(DD) || null === (0, nD.b)(DD)) || void 0))
              }
            }), MD.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let DD = null;
          const ED = () => {
            var ED;
            return (null === (ED = DD) || void 0 === ED ? void 0 : ED.namesVersion) !== (0, vD.i)() && (DD = {
              namesVersion: (0, vD.i)(),
              infos: VD(bD)
            }), DD.infos
          };
          return {
            current: ED,
            watch: aD => (0, TD.p)((cD => {
              cD.some(WD) && (DD = null, aD(ED()))
            }))
          }
        }(),
        creativeVisibility: (0, TD.j)((function() {
          const DD = {};
          for (const mD of null !== (ED = null === (aD = jD) || void 0 === aD ? void 0 : aD.creativeItemIds()) && void 0 !== ED ? ED : []) {
            var ED, aD, TD, nD;
            const sD = (0, vD.e)(mD);
            if (void 0 === sD) continue;
            const ID = null !== (TD = kD.e.get((0, cD.f)(sD, "showInCreativeInven"))) && void 0 !== TD ? TD : null === (nD = jD) || void 0 === nD ? void 0 : nD.showInCreativeInvenOf(mD);
            "boolean" === typeof ID && (DD[sD] = ID)
          }
          return {
            publicLobby: (0, mD.y)((0, sD.e)().lobbyName),
            shownInGame: DD
          }
        }), ["connectedGameChanged"], (0, TD.d)("ShowInCreativeInven")),
        fullInventory: (0, TD.j)(wD, [], (0, TD.f)("useInventory", "useFullInventory"))
      },
      PD = {
        inventoryDropRequested: FD.b.events.inventoryDropRequested,
        chestToggled: FD.b.events.chestToggled,
        chestRefreshed: FD.b.events.chestRefreshed,
        inventorySynced: FD.b.events.inventorySynced,
        enchantingTableOpened: FD.b.events.enchantingTableOpened
      },
      ND = {
        removeInventoryItem: FD.b.commands.removeInventoryItem,
        swapInventorySlots: FD.b.commands.swapInventorySlots,
        moveInventoryItem: FD.b.commands.moveInventoryItem,
        quickMoveInventoryItem: FD.b.commands.quickMoveInventoryItem,
        closeChest: FD.b.commands.closeChest,
        setInventoryOpen(DD) {
          (0, uD.l)(yD.x.InventoryOpen, DD ? yD.x.InventoryOpen : 0)
        },
        focusCrafting: FD.b.commands.focusCrafting,
        craftRecipe: FD.b.commands.craftRecipe,
        salvageItem: FD.b.commands.salvageItem,
        enchantItem: FD.b.commands.enchantItem,
        changeIronChestPasskey(DD) {
          var ED;
          let {
            pos: aD,
            Rv: cD
          } = DD;
          null === (ED = (0, ID.e)()) || void 0 === ED || ED.send(SD.b.ChangeIronChestPasskey, (0, SD.h)({
            ba: aD,
            Rv: cD
          }))
        },
        openIronChest(DD) {
          var ED;
          let {
            pos: aD,
            Rv: cD
          } = DD;
          null === (ED = (0, ID.e)()) || void 0 === ED || ED.send(SD.b.OpenIronChest, (0, SD.E)({
            ba: aD,
            Rv: cD
          }))
        }
      },
      GD = {
        enchantingOffer: FD.b.queries.enchantingOffer
      }
  },
  44772: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => sD,
      f: () => nD,
      i: () => vD
    });
    var cD = aD(1574),
      mD = aD(44745);
    const kD = new TextDecoder,
      TD = new TextEncoder;

    function vD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const TD = DD.queries.entityName(ED);
      if (TD === mD.yc) return;
      const vD = DD.memoryData(DD.scratch(), 4 + TD, 4, "entity_name's answer");
      if (!vD) return;
      const nD = vD.getUint32(0, !0),
        sD = kD.decode(new Uint8Array(vD.buffer, vD.byteOffset + 4, TD));
      return (0, cD.e)(sD, aD, nD === mD.Md ? null : nD)
    }

    function nD(DD, ED, aD) {
      const cD = TD.encode(aD);
      if (cD.length > mD.ub) return !1;
      const kD = DD.memoryView(Uint8Array, DD.scratch(), cD.length, "has_effect's name");
      return !!kD && (kD.set(cD), 1 === DD.queries.hasEffect(ED, cD.length))
    }

    function sD(DD, ED, aD, cD) {
      const TD = DD.queries.blockData(ED, aD, cD);
      if (TD === mD.yc) return;
      const vD = DD.memoryView(Uint8Array, DD.scratch(), TD, "block_data's answer");
      return vD ? JSON.parse(kD.decode(vD)) : void 0
    }
  },
  42634: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => cD,
      h: () => ID,
      k: () => TD,
      o: () => mD,
      p: () => vD,
      q: () => sD
    });
    class cD extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function mD(DD) {
      return DD instanceof RangeError && /call stack/i.test(DD.message) || DD instanceof Error && "InternalError" === DD.name && /recursion/i.test(DD.message)
    }
    const kD = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function TD(DD) {
      var ED;
      return DD instanceof WebAssembly.RuntimeError || DD instanceof cD || mD(DD) && kD.test(null !== (ED = DD.stack) && void 0 !== ED ? ED : "")
    }

    function vD(DD, ED) {
      if (TD(DD)) throw DD;
      console.error(ED, DD)
    }

    function nD(DD, ED, aD, mD, kD) {
      if (ED % mD !== 0 || ED + aD > DD.byteLength) throw new cD(`${kD}: ${aD} bytes at ${ED}, ${mD}-aligned, outside ${DD.byteLength} bytes of memory`)
    }

    function sD(DD, ED, aD, cD, mD) {
      return 0 === aD ? null : (nD(ED, aD, cD * DD.BYTES_PER_ELEMENT, DD.BYTES_PER_ELEMENT, mD), new DD(ED, aD, cD))
    }

    function ID(DD, ED, aD, cD, mD) {
      return 0 === ED ? null : (nD(DD, ED, aD, cD, mD), new DataView(DD, ED, aD))
    }
  },
  42683: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD,
      d: () => VD,
      e: () => FD,
      g: () => jD,
      k: () => yD,
      n: () => SD,
      r: () => ID,
      s: () => uD,
      v: () => CD
    });
    class cD extends Error {
      constructor(DD) {
        super(`the join's code did not load: ${DD instanceof Error?DD.message:String(DD)}`, {
          cause: DD
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === DD || void 0 === DD ? void 0 : DD.request
      }
    }
    let mD = null,
      kD = null,
      TD = null;
    const vD = [];
    let nD = null;

    function sD(DD, ED) {
      try {
        DD(ED)
      } catch (aD) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", aD)
      }
    }

    function ID() {
      return nD
    }

    function uD(DD) {
      null === nD ? vD.push(DD) : sD(DD, nD)
    }

    function yD(DD) {
      return mD ??= Promise.all([aD.e(103), aD.e(102), aD.e(140), aD.e(228), aD.e(107), aD.e(267), aD.e(310), aD.e(167), aD.e(293), aD.e(137), aD.e(314), aD.e(349), aD.e(350), aD.e(112), aD.e(114), aD.e(292), aD.e(171), aD.e(271), aD.e(60), aD.e(128), aD.e(351), aD.e(337), aD.e(324), aD.e(309), aD.e(82)]).then((() => aD(46152))).then((ED => {
        ED.loadAudio(DD), nD = ED;
        for (const DD of vD.splice(0)) sD(DD, ED);
        return ED
      })).catch((DD => {
        throw mD = null, DD
      })), mD
    }
    async function SD(DD, ED) {
      try {
        const aD = await yD(DD);
        await aD.loadClientGame(ED)
      } catch (aD) {
        throw new cD(aD)
      }
    }

    function CD(DD, ED) {
      kD = {
        running: DD,
        shell: ED
      }
    }

    function FD() {
      return TD
    }
    async function jD(DD) {
      const ED = kD;
      if ((null === ED || void 0 === ED ? void 0 : ED.running) !== DD) throw new Error("the core's session has ended");
      const aD = await yD(ED.shell.audio).catch((DD => {
        throw new cD(DD)
      }));
      if (null !== TD) return TD;
      if (kD !== ED || DD.isStopped) throw new Error("the core stopped while the game code loaded");
      if (TD = aD.startGameHost(DD, ED.shell), null === TD) throw new Error("the core's shared tables didn't read, so the game can't start");
      return TD
    }

    function VD() {
      null !== TD && (null !== nD ? nD.endGameHost(TD) : TD.closeGame()), TD = null, kD = null
    }
  },
  44833: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      f: () => vD
    });
    var cD = aD(148),
      mD = aD(10592);
    const kD = new Set(mD.i),
      TD = new Map;

    function vD(DD, ED) {
      let aD = TD.get(ED);
      void 0 === aD && (aD = new Map, TD.set(ED, aD));
      let mD = aD.get(DD);
      return void 0 === mD && (mD = `${DD}${(0,cD.p)(ED)}`, aD.set(DD, mD)), mD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);