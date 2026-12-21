/*! For license information please see 6mv4m.335.99576279.chunk.js.LICENSE.txt */
export const id = 335;
export const ids = [335];
export const modules = {
    43506: (EE, mE, XE) => {
        XE.r(mE), XE.d(mE, {
          ActionCodeOperation: () => cE,
          ActionCodeURL: () => am,
          AuthCredential: () => xm,
          AuthErrorCodes: () => PE,
          EmailAuthCredential: () => Ym,
          EmailAuthProvider: () => EX,
          FacebookAuthProvider: () => OX,
          FactorId: () => DE,
          GithubAuthProvider: () => lX,
          GoogleAuthProvider: () => pX,
          OAuthCredential: () => rm,
          OAuthProvider: () => uX,
          OperationType: () => IE,
          PhoneAuthCredential: () => dm,
          PhoneAuthProvider: () => XO,
          PhoneMultiFactorGenerator: () => mp,
          ProviderId: () => qE,
          RecaptchaVerifier: () => ru,
          SAMLAuthProvider: () => DX,
          SignInMethod: () => CE,
          TotpMultiFactorGenerator: () => Xp,
          TotpSecret: () => pp,
          TwitterAuthProvider: () => qX,
          applyActionCode: () => BX,
          beforeAuthStateChanged: () => pu,
          browserLocalPersistence: () => Tu,
          browserPopupRedirectResolver: () => aO,
          browserSessionPersistence: () => bu,
          checkActionCode: () => fX,
          confirmPasswordReset: () => RX,
          connectAuthEmulator: () => Km,
          createUserWithEmailAndPassword: () => gX,
          debugErrorMap: () => ME,
          deleteUser: () => Cu,
          fetchSignInMethodsForEmail: () => wX,
          getAdditionalUserInfo: () => mu,
          getAuth: () => Lp,
          getIdToken: () => VE,
          getIdTokenResult: () => YE,
          getMultiFactorResolver: () => Lu,
          getRedirectResult: () => hO,
          inMemoryPersistence: () => Um,
          indexedDBLocalPersistence: () => xu,
          initializeAuth: () => fm,
          initializeRecaptchaConfig: () => uu,
          isSignInWithEmailLink: () => NX,
          linkWithCredential: () => HX,
          linkWithPhoneNumber: () => au,
          linkWithPopup: () => cO,
          linkWithRedirect: () => HO,
          multiFactor: () => Au,
          onAuthStateChanged: () => lu,
          onIdTokenChanged: () => Ou,
          parseActionCodeURL: () => tm,
          prodErrorMap: () => eE,
          reauthenticateWithCredential: () => hX,
          reauthenticateWithPhoneNumber: () => tu,
          reauthenticateWithPopup: () => IO,
          reauthenticateWithRedirect: () => bO,
          reload: () => Em,
          sendEmailVerification: () => GX,
          sendPasswordResetEmail: () => sX,
          sendSignInLinkToEmail: () => xX,
          setPersistence: () => Xu,
          signInAnonymously: () => LX,
          signInWithCredential: () => bX,
          signInWithCustomToken: () => jX,
          signInWithEmailAndPassword: () => WX,
          signInWithEmailLink: () => FX,
          signInWithPhoneNumber: () => du,
          signInWithPopup: () => CO,
          signInWithRedirect: () => yO,
          signOut: () => qu,
          unlink: () => PX,
          updateCurrentUser: () => Du,
          updateEmail: () => VX,
          updatePassword: () => YX,
          updatePhoneNumber: () => mO,
          updateProfile: () => nX,
          useDeviceLanguage: () => Uu,
          verifyBeforeUpdateEmail: () => vX,
          verifyPasswordResetCode: () => KX
        });
        var uE = XE(43498),
          OE = XE(43489);

        function pE(EE, mE) {
          var XE = {};
          for (var uE in EE) Object.prototype.hasOwnProperty.call(EE, uE) && mE.indexOf(uE) < 0 && (XE[uE] = EE[uE]);
          if (null != EE && "function" === typeof Object.getOwnPropertySymbols) {
            var OE = 0;
            for (uE = Object.getOwnPropertySymbols(EE); OE < uE.length; OE++) mE.indexOf(uE[OE]) < 0 && Object.prototype.propertyIsEnumerable.call(EE, uE[OE]) && (XE[uE[OE]] = EE[uE[OE]])
          }
          return XE
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var lE = XE(43501),
          UE = XE(43493);
        const DE = {
            PHONE: "phone",
            TOTP: "totp"
          },
          qE = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          CE = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          IE = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          cE = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function LE() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const ME = function() {
            return {
              "admin-restricted-operation": "This operation is restricted to administrators only.",
              "argument-error": "",
              "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
              "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
              "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
              "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
              "cordova-not-ready": "Cordova framework is not ready.",
              "cors-unsupported": "This browser is not supported.",
              "credential-already-in-use": "This credential is already associated with a different user account.",
              "custom-token-mismatch": "The custom token corresponds to a different audience.",
              "requires-recent-login": "This operation is sensitive and requires recent authentication. Log in again before retrying this request.",
              "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.",
              "dynamic-link-not-activated": "Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.",
              "email-change-needs-verification": "Multi-factor users must always have a verified email.",
              "email-already-in-use": "The email address is already in use by another account.",
              "emulator-config-failed": 'Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling "connectAuthEmulator()" sooner.',
              "expired-action-code": "The action code has expired.",
              "cancelled-popup-request": "This operation has been cancelled due to another conflicting popup being opened.",
              "internal-error": "An internal AuthError has occurred.",
              "invalid-app-credential": "The phone verification request contains an invalid application verifier. The reCAPTCHA token response is either invalid or expired.",
              "invalid-app-id": "The mobile app identifier is not registed for the current project.",
              "invalid-user-token": "This user's credential isn't valid for this project. This can happen if the user's token has been tampered with, or if the user isn't for the project associated with this API key.",
              "invalid-auth-event": "An internal AuthError has occurred.",
              "invalid-verification-code": "The SMS verification code used to create the phone auth credential is invalid. Please resend the verification code sms and be sure to use the verification code provided by the user.",
              "invalid-continue-uri": "The continue URL provided in the request is invalid.",
              "invalid-cordova-configuration": "The following Cordova plugins must be installed to enable OAuth sign-in: cordova-plugin-buildinfo, cordova-universal-links-plugin, cordova-plugin-browsertab, cordova-plugin-inappbrowser and cordova-plugin-customurlscheme.",
              "invalid-custom-token": "The custom token format is incorrect. Please check the documentation.",
              "invalid-dynamic-link-domain": "The provided dynamic link domain is not configured or authorized for the current project.",
              "invalid-email": "The email address is badly formatted.",
              "invalid-emulator-scheme": "Emulator URL must start with a valid scheme (http:// or https://).",
              "invalid-api-key": "Your API key is invalid, please check you have copied it correctly.",
              "invalid-cert-hash": "The SHA-1 certificate hash provided is invalid.",
              "invalid-credential": "The supplied auth credential is malformed or has expired.",
              "invalid-message-payload": "The email template corresponding to this action contains invalid characters in its message. Please fix by going to the Auth email templates section in the Firebase Console.",
              "invalid-multi-factor-session": "The request does not contain a valid proof of first factor successful sign-in.",
              "invalid-oauth-provider": "EmailAuthProvider is not supported for this operation. This operation only supports OAuth providers.",
              "invalid-oauth-client-id": "The OAuth client ID provided is either invalid or does not match the specified API key.",
              "unauthorized-domain": "This domain is not authorized for OAuth operations for your Firebase project. Edit the list of authorized domains from the Firebase console.",
              "invalid-action-code": "The action code is invalid. This can happen if the code is malformed, expired, or has already been used.",
              "wrong-password": "The password is invalid or the user does not have a password.",
              "invalid-persistence-type": "The specified persistence type is invalid. It can only be local, session or none.",
              "invalid-phone-number": "The format of the phone number provided is incorrect. Please enter the phone number in a format that can be parsed into E.164 format. E.164 phone numbers are written in the format [+][country code][subscriber number including area code].",
              "invalid-provider-id": "The specified provider ID is invalid.",
              "invalid-recipient-email": "The email corresponding to this action failed to send as the provided recipient email address is invalid.",
              "invalid-sender": "The email template corresponding to this action contains an invalid sender email or name. Please fix by going to the Auth email templates section in the Firebase Console.",
              "invalid-verification-id": "The verification ID used to create the phone auth credential is invalid.",
              "invalid-tenant-id": "The Auth instance's tenant ID is invalid.",
              "login-blocked": "Login blocked by user-provided method: {$originalMessage}",
              "missing-android-pkg-name": "An Android Package Name must be provided if the Android App is required to be installed.",
              "auth-domain-config-required": "Be sure to include authDomain when calling firebase.initializeApp(), by following the instructions in the Firebase console.",
              "missing-app-credential": "The phone verification request is missing an application verifier assertion. A reCAPTCHA response token needs to be provided.",
              "missing-verification-code": "The phone auth credential was created with an empty SMS verification code.",
              "missing-continue-uri": "A continue URL must be provided in the request.",
              "missing-iframe-start": "An internal AuthError has occurred.",
              "missing-ios-bundle-id": "An iOS Bundle ID must be provided if an App Store ID is provided.",
              "missing-or-invalid-nonce": "The request does not contain a valid nonce. This can occur if the SHA-256 hash of the provided raw nonce does not match the hashed nonce in the ID token payload.",
              "missing-password": "A non-empty password must be provided",
              "missing-multi-factor-info": "No second factor identifier is provided.",
              "missing-multi-factor-session": "The request is missing proof of first factor successful sign-in.",
              "missing-phone-number": "To send verification codes, provide a phone number for the recipient.",
              "missing-verification-id": "The phone auth credential was created with an empty verification ID.",
              "app-deleted": "This instance of FirebaseApp has been deleted.",
              "multi-factor-info-not-found": "The user does not have a second factor matching the identifier provided.",
              "multi-factor-auth-required": "Proof of ownership of a second factor is required to complete sign-in.",
              "account-exists-with-different-credential": "An account already exists with the same email address but different sign-in credentials. Sign in using a provider associated with this email address.",
              "network-request-failed": "A network AuthError (such as timeout, interrupted connection or unreachable host) has occurred.",
              "no-auth-event": "An internal AuthError has occurred.",
              "no-such-provider": "User was not linked to an account with the given provider.",
              "null-user": "A null user object was provided as the argument for an operation which requires a non-null user object.",
              "operation-not-allowed": "The given sign-in provider is disabled for this Firebase project. Enable it in the Firebase console, under the sign-in method tab of the Auth section.",
              "operation-not-supported-in-this-environment": 'This operation is not supported in the environment this application is running on. "location.protocol" must be http, https or chrome-extension and web storage must be enabled.',
              "popup-blocked": "Unable to establish a connection with the popup. It may have been blocked by the browser.",
              "popup-closed-by-user": "The popup has been closed by the user before finalizing the operation.",
              "provider-already-linked": "User can only be linked to one identity for the given provider.",
              "quota-exceeded": "The project's quota for this operation has been exceeded.",
              "redirect-cancelled-by-user": "The redirect operation has been cancelled by the user before finalizing.",
              "redirect-operation-pending": "A redirect sign-in operation is already pending.",
              "rejected-credential": "The request contains malformed or mismatching credentials.",
              "second-factor-already-in-use": "The second factor is already enrolled on this account.",
              "maximum-second-factor-count-exceeded": "The maximum allowed number of second factors on a user has been exceeded.",
              "tenant-id-mismatch": "The provided tenant ID does not match the Auth instance's tenant ID",
              timeout: "The operation has timed out.",
              "user-token-expired": "The user's credential is no longer valid. The user must sign in again.",
              "too-many-requests": "We have blocked all requests from this device due to unusual activity. Try again later.",
              "unauthorized-continue-uri": "The domain of the continue URL is not whitelisted.  Please whitelist the domain in the Firebase console.",
              "unsupported-first-factor": "Enrolling a second factor or signing in with a multi-factor account requires sign-in with a supported first factor.",
              "unsupported-persistence-type": "The current environment does not support the specified persistence type.",
              "unsupported-tenant-operation": "This operation is not supported in a multi-tenant context.",
              "unverified-email": "The operation requires a verified email.",
              "user-cancelled": "The user did not grant your application the permissions it requested.",
              "user-not-found": "There is no user record corresponding to this identifier. The user may have been deleted.",
              "user-disabled": "The user account has been disabled by an administrator.",
              "user-mismatch": "The supplied credentials do not correspond to the previously signed in user.",
              "user-signed-out": "",
              "weak-password": "The password must be 6 characters long or more.",
              "web-storage-unsupported": "This browser is not supported or 3rd party cookies and data may be disabled.",
              "already-initialized": "initializeAuth() has already been called with different options. To avoid this error, call initializeAuth() with the same options as when it was originally called, or call getAuth() to return the already initialized instance.",
              "missing-recaptcha-token": "The reCAPTCHA token is missing when sending request to the backend.",
              "invalid-recaptcha-token": "The reCAPTCHA token is invalid when sending request to the backend.",
              "invalid-recaptcha-action": "The reCAPTCHA action is invalid when sending request to the backend.",
              "recaptcha-not-enabled": "reCAPTCHA Enterprise integration is not enabled for this project.",
              "missing-client-type": "The reCAPTCHA client type is missing when sending request to the backend.",
              "missing-recaptcha-version": "The reCAPTCHA version is missing when sending request to the backend.",
              "invalid-req-type": "Invalid request parameters.",
              "invalid-recaptcha-version": "The reCAPTCHA version is invalid when sending request to the backend."
            }
          },
          eE = LE,
          AE = new uE.h("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          PE = {
            ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
            ARGUMENT_ERROR: "auth/argument-error",
            APP_NOT_AUTHORIZED: "auth/app-not-authorized",
            APP_NOT_INSTALLED: "auth/app-not-installed",
            CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
            CODE_EXPIRED: "auth/code-expired",
            CORDOVA_NOT_READY: "auth/cordova-not-ready",
            CORS_UNSUPPORTED: "auth/cors-unsupported",
            CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
            CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
            CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login",
            DEPENDENT_SDK_INIT_BEFORE_AUTH: "auth/dependent-sdk-initialized-before-auth",
            DYNAMIC_LINK_NOT_ACTIVATED: "auth/dynamic-link-not-activated",
            EMAIL_CHANGE_NEEDS_VERIFICATION: "auth/email-change-needs-verification",
            EMAIL_EXISTS: "auth/email-already-in-use",
            EMULATOR_CONFIG_FAILED: "auth/emulator-config-failed",
            EXPIRED_OOB_CODE: "auth/expired-action-code",
            EXPIRED_POPUP_REQUEST: "auth/cancelled-popup-request",
            INTERNAL_ERROR: "auth/internal-error",
            INVALID_API_KEY: "auth/invalid-api-key",
            INVALID_APP_CREDENTIAL: "auth/invalid-app-credential",
            INVALID_APP_ID: "auth/invalid-app-id",
            INVALID_AUTH: "auth/invalid-user-token",
            INVALID_AUTH_EVENT: "auth/invalid-auth-event",
            INVALID_CERT_HASH: "auth/invalid-cert-hash",
            INVALID_CODE: "auth/invalid-verification-code",
            INVALID_CONTINUE_URI: "auth/invalid-continue-uri",
            INVALID_CORDOVA_CONFIGURATION: "auth/invalid-cordova-configuration",
            INVALID_CUSTOM_TOKEN: "auth/invalid-custom-token",
            INVALID_DYNAMIC_LINK_DOMAIN: "auth/invalid-dynamic-link-domain",
            INVALID_EMAIL: "auth/invalid-email",
            INVALID_EMULATOR_SCHEME: "auth/invalid-emulator-scheme",
            INVALID_IDP_RESPONSE: "auth/invalid-credential",
            INVALID_MESSAGE_PAYLOAD: "auth/invalid-message-payload",
            INVALID_MFA_SESSION: "auth/invalid-multi-factor-session",
            INVALID_OAUTH_CLIENT_ID: "auth/invalid-oauth-client-id",
            INVALID_OAUTH_PROVIDER: "auth/invalid-oauth-provider",
            INVALID_OOB_CODE: "auth/invalid-action-code",
            INVALID_ORIGIN: "auth/unauthorized-domain",
            INVALID_PASSWORD: "auth/wrong-password",
            INVALID_PERSISTENCE: "auth/invalid-persistence-type",
            INVALID_PHONE_NUMBER: "auth/invalid-phone-number",
            INVALID_PROVIDER_ID: "auth/invalid-provider-id",
            INVALID_RECIPIENT_EMAIL: "auth/invalid-recipient-email",
            INVALID_SENDER: "auth/invalid-sender",
            INVALID_SESSION_INFO: "auth/invalid-verification-id",
            INVALID_TENANT_ID: "auth/invalid-tenant-id",
            MFA_INFO_NOT_FOUND: "auth/multi-factor-info-not-found",
            MFA_REQUIRED: "auth/multi-factor-auth-required",
            MISSING_ANDROID_PACKAGE_NAME: "auth/missing-android-pkg-name",
            MISSING_APP_CREDENTIAL: "auth/missing-app-credential",
            MISSING_AUTH_DOMAIN: "auth/auth-domain-config-required",
            MISSING_CODE: "auth/missing-verification-code",
            MISSING_CONTINUE_URI: "auth/missing-continue-uri",
            MISSING_IFRAME_START: "auth/missing-iframe-start",
            MISSING_IOS_BUNDLE_ID: "auth/missing-ios-bundle-id",
            MISSING_OR_INVALID_NONCE: "auth/missing-or-invalid-nonce",
            MISSING_MFA_INFO: "auth/missing-multi-factor-info",
            MISSING_MFA_SESSION: "auth/missing-multi-factor-session",
            MISSING_PHONE_NUMBER: "auth/missing-phone-number",
            MISSING_SESSION_INFO: "auth/missing-verification-id",
            MODULE_DESTROYED: "auth/app-deleted",
            NEED_CONFIRMATION: "auth/account-exists-with-different-credential",
            NETWORK_REQUEST_FAILED: "auth/network-request-failed",
            NULL_USER: "auth/null-user",
            NO_AUTH_EVENT: "auth/no-auth-event",
            NO_SUCH_PROVIDER: "auth/no-such-provider",
            OPERATION_NOT_ALLOWED: "auth/operation-not-allowed",
            OPERATION_NOT_SUPPORTED: "auth/operation-not-supported-in-this-environment",
            POPUP_BLOCKED: "auth/popup-blocked",
            POPUP_CLOSED_BY_USER: "auth/popup-closed-by-user",
            PROVIDER_ALREADY_LINKED: "auth/provider-already-linked",
            QUOTA_EXCEEDED: "auth/quota-exceeded",
            REDIRECT_CANCELLED_BY_USER: "auth/redirect-cancelled-by-user",
            REDIRECT_OPERATION_PENDING: "auth/redirect-operation-pending",
            REJECTED_CREDENTIAL: "auth/rejected-credential",
            SECOND_FACTOR_ALREADY_ENROLLED: "auth/second-factor-already-in-use",
            SECOND_FACTOR_LIMIT_EXCEEDED: "auth/maximum-second-factor-count-exceeded",
            TENANT_ID_MISMATCH: "auth/tenant-id-mismatch",
            TIMEOUT: "auth/timeout",
            TOKEN_EXPIRED: "auth/user-token-expired",
            TOO_MANY_ATTEMPTS_TRY_LATER: "auth/too-many-requests",
            UNAUTHORIZED_DOMAIN: "auth/unauthorized-continue-uri",
            UNSUPPORTED_FIRST_FACTOR: "auth/unsupported-first-factor",
            UNSUPPORTED_PERSISTENCE: "auth/unsupported-persistence-type",
            UNSUPPORTED_TENANT_OPERATION: "auth/unsupported-tenant-operation",
            UNVERIFIED_EMAIL: "auth/unverified-email",
            USER_CANCELLED: "auth/user-cancelled",
            USER_DELETED: "auth/user-not-found",
            USER_DISABLED: "auth/user-disabled",
            USER_MISMATCH: "auth/user-mismatch",
            USER_SIGNED_OUT: "auth/user-signed-out",
            WEAK_PASSWORD: "auth/weak-password",
            WEB_STORAGE_UNSUPPORTED: "auth/web-storage-unsupported",
            ALREADY_INITIALIZED: "auth/already-initialized",
            RECAPTCHA_NOT_ENABLED: "auth/recaptcha-not-enabled",
            MISSING_RECAPTCHA_TOKEN: "auth/missing-recaptcha-token",
            INVALID_RECAPTCHA_TOKEN: "auth/invalid-recaptcha-token",
            INVALID_RECAPTCHA_ACTION: "auth/invalid-recaptcha-action",
            MISSING_CLIENT_TYPE: "auth/missing-client-type",
            MISSING_RECAPTCHA_VERSION: "auth/missing-recaptcha-version",
            INVALID_RECAPTCHA_VERSION: "auth/invalid-recaptcha-version",
            INVALID_REQ_TYPE: "auth/invalid-req-type"
          },
          oE = new lE.d("@firebase/auth");

        function JE(EE) {
          if (oE.logLevel <= lE.b.ERROR) {
            for (var mE = arguments.length, XE = new Array(mE > 1 ? mE - 1 : 0), uE = 1; uE < mE; uE++) XE[uE - 1] = arguments[uE];
            oE.error(`Auth (${OE.d}): ${EE}`, ...XE)
          }
        }

        function TE(EE) {
          for (var mE = arguments.length, XE = new Array(mE > 1 ? mE - 1 : 0), uE = 1; uE < mE; uE++) XE[uE - 1] = arguments[uE];
          throw hE(EE, ...XE)
        }

        function yE(EE) {
          for (var mE = arguments.length, XE = new Array(mE > 1 ? mE - 1 : 0), uE = 1; uE < mE; uE++) XE[uE - 1] = arguments[uE];
          return hE(EE, ...XE)
        }

        function bE(EE, mE, XE) {
          const OE = Object.assign(Object.assign({}, eE()), {
            [mE]: XE
          });
          return new uE.h("auth", "Firebase", OE).create(mE, {
            appName: EE.name
          })
        }

        function HE(EE, mE, XE) {
          if (!(mE instanceof XE)) throw XE.name !== mE.constructor.name && TE(EE, "argument-error"), bE(EE, "argument-error", `Type of ${mE.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function hE(EE) {
          for (var mE = arguments.length, XE = new Array(mE > 1 ? mE - 1 : 0), uE = 1; uE < mE; uE++) XE[uE - 1] = arguments[uE];
          if ("string" !== typeof EE) {
            const mE = XE[0],
              uE = [...XE.slice(1)];
            return uE[0] && (uE[0].appName = EE.name), EE._errorFactory.create(mE, ...uE)
          }
          return AE.create(EE, ...XE)
        }

        function jE(EE, mE) {
          if (!EE) {
            for (var XE = arguments.length, uE = new Array(XE > 2 ? XE - 2 : 0), OE = 2; OE < XE; OE++) uE[OE - 2] = arguments[OE];
            throw hE(mE, ...uE)
          }
        }

        function zE(EE) {
          const mE = "INTERNAL ASSERTION FAILED: " + EE;
          throw JE(mE), new Error(mE)
        }

        function QE(EE, mE) {
          EE || zE(mE)
        }

        function SE() {
          var EE;
          return "undefined" !== typeof self && (null === (EE = self.location) || void 0 === EE ? void 0 : EE.href) || ""
        }

        function iE() {
          return "http:" === sE() || "https:" === sE()
        }

        function sE() {
          var EE;
          return "undefined" !== typeof self && (null === (EE = self.location) || void 0 === EE ? void 0 : EE.protocol) || null
        }
        class RE {
          constructor(EE, mE) {
            this.shortDelay = EE, this.longDelay = mE, QE(mE > EE, "Short delay should be less than long delay!"), this.isMobile = (0, uE.cb)() || (0, uE.gb)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (iE() || (0, uE.Q)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function BE(EE, mE) {
          QE(EE.emulator, "Emulator should always be set here");
          const {
            url: XE
          } = EE.emulator;
          return mE ? `${XE}${mE.startsWith("/")?mE.slice(1):mE}` : XE
        }
        class fE {
          static initialize(EE, mE, XE) {
            this.fetchImpl = EE, mE && (this.headersImpl = mE), XE && (this.responseImpl = XE)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void zE("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void zE("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void zE("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const KE = {
            CREDENTIAL_MISMATCH: "custom-token-mismatch",
            MISSING_CUSTOM_TOKEN: "internal-error",
            INVALID_IDENTIFIER: "invalid-email",
            MISSING_CONTINUE_URI: "internal-error",
            INVALID_PASSWORD: "wrong-password",
            MISSING_PASSWORD: "missing-password",
            EMAIL_EXISTS: "email-already-in-use",
            PASSWORD_LOGIN_DISABLED: "operation-not-allowed",
            INVALID_IDP_RESPONSE: "invalid-credential",
            INVALID_PENDING_TOKEN: "invalid-credential",
            FEDERATED_USER_ID_ALREADY_LINKED: "credential-already-in-use",
            MISSING_REQ_TYPE: "internal-error",
            EMAIL_NOT_FOUND: "user-not-found",
            RESET_PASSWORD_EXCEED_LIMIT: "too-many-requests",
            EXPIRED_OOB_CODE: "expired-action-code",
            INVALID_OOB_CODE: "invalid-action-code",
            MISSING_OOB_CODE: "internal-error",
            CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "requires-recent-login",
            INVALID_ID_TOKEN: "invalid-user-token",
            TOKEN_EXPIRED: "user-token-expired",
            USER_NOT_FOUND: "user-token-expired",
            TOO_MANY_ATTEMPTS_TRY_LATER: "too-many-requests",
            INVALID_CODE: "invalid-verification-code",
            INVALID_SESSION_INFO: "invalid-verification-id",
            INVALID_TEMPORARY_PROOF: "invalid-credential",
            MISSING_SESSION_INFO: "missing-verification-id",
            SESSION_EXPIRED: "code-expired",
            MISSING_ANDROID_PACKAGE_NAME: "missing-android-pkg-name",
            UNAUTHORIZED_DOMAIN: "unauthorized-continue-uri",
            INVALID_OAUTH_CLIENT_ID: "invalid-oauth-client-id",
            ADMIN_ONLY_OPERATION: "admin-restricted-operation",
            INVALID_MFA_PENDING_CREDENTIAL: "invalid-multi-factor-session",
            MFA_ENROLLMENT_NOT_FOUND: "multi-factor-info-not-found",
            MISSING_MFA_ENROLLMENT_ID: "missing-multi-factor-info",
            MISSING_MFA_PENDING_CREDENTIAL: "missing-multi-factor-session",
            SECOND_FACTOR_EXISTS: "second-factor-already-in-use",
            SECOND_FACTOR_LIMIT_EXCEEDED: "maximum-second-factor-count-exceeded",
            BLOCKING_FUNCTION_ERROR_RESPONSE: "internal-error",
            RECAPTCHA_NOT_ENABLED: "recaptcha-not-enabled",
            MISSING_RECAPTCHA_TOKEN: "missing-recaptcha-token",
            INVALID_RECAPTCHA_TOKEN: "invalid-recaptcha-token",
            INVALID_RECAPTCHA_ACTION: "invalid-recaptcha-action",
            MISSING_CLIENT_TYPE: "missing-client-type",
            MISSING_RECAPTCHA_VERSION: "missing-recaptcha-version",
            INVALID_RECAPTCHA_VERSION: "invalid-recaptcha-version",
            INVALID_REQ_TYPE: "invalid-req-type"
          },
          gE = new RE(3e4, 6e4);

        function WE(EE, mE) {
          return EE.tenantId && !mE.tenantId ? Object.assign(Object.assign({}, mE), {
            tenantId: EE.tenantId
          }) : mE
        }
        async function xE(EE, mE, XE, OE) {
          return NE(EE, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let pE = {},
              lE = {};
            OE && ("GET" === mE ? lE = OE : pE = {
              body: JSON.stringify(OE)
            });
            const UE = (0, uE.kb)(Object.assign({
                key: EE.config.apiKey
              }, lE)).slice(1),
              DE = await EE._getAdditionalHeaders();
            return DE["Content-Type"] = "application/json", EE.languageCode && (DE["X-Firebase-Locale"] = EE.languageCode), fE.fetch()(wE(EE, EE.config.apiHost, XE, UE), Object.assign({
              method: mE,
              headers: DE,
              referrerPolicy: "no-referrer"
            }, pE))
          }))
        }
        async function NE(EE, mE, XE) {
          EE._canInitEmulator = !1;
          const OE = Object.assign(Object.assign({}, KE), mE);
          try {
            const mE = new GE(EE),
              uE = await Promise.race([XE(), mE.promise]);
            mE.clearNetworkTimeout();
            const pE = await uE.json();
            if ("needConfirmation" in pE) throw vE(EE, "account-exists-with-different-credential", pE);
            if (uE.ok && !("errorMessage" in pE)) return pE;
            {
              const mE = uE.ok ? pE.errorMessage : pE.error.message,
                [XE, lE] = mE.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === XE) throw vE(EE, "credential-already-in-use", pE);
              if ("EMAIL_EXISTS" === XE) throw vE(EE, "email-already-in-use", pE);
              if ("USER_DISABLED" === XE) throw vE(EE, "user-disabled", pE);
              const UE = OE[XE] || XE.toLowerCase().replace(/[_\s]+/g, "-");
              if (lE) throw bE(EE, UE, lE);
              TE(EE, UE)
            }
          } catch (pE) {
            if (pE instanceof uE.i) throw pE;
            TE(EE, "network-request-failed", {
              message: String(pE)
            })
          }
        }
        async function FE(EE, mE, XE, uE) {
          let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const pE = await xE(EE, mE, XE, uE, OE);
          return "mfaPendingCredential" in pE && TE(EE, "multi-factor-auth-required", {
            _serverResponse: pE
          }), pE
        }

        function wE(EE, mE, XE, uE) {
          const OE = `${mE}${XE}?${uE}`;
          return EE.config.emulator ? BE(EE.config, OE) : `${EE.config.apiScheme}://${OE}`
        }
        class GE {
          constructor(EE) {
            this.auth = EE, this.timer = null, this.promise = new Promise(((EE, mE) => {
              this.timer = setTimeout((() => mE(yE(this.auth, "network-request-failed"))), gE.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function vE(EE, mE, XE) {
          const uE = {
            appName: EE.name
          };
          XE.email && (uE.email = XE.email), XE.phoneNumber && (uE.phoneNumber = XE.phoneNumber);
          const OE = yE(EE, mE, uE);
          return OE.customData._tokenResponse = XE, OE
        }

        function nE(EE) {
          if (EE) try {
            const mE = new Date(Number(EE));
            if (!isNaN(mE.getTime())) return mE.toUTCString()
          } catch (mE) {}
        }

        function VE(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, uE.L)(EE).getIdToken(mE)
        }
        async function YE(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const XE = (0, uE.L)(EE),
            OE = await XE.getIdToken(mE),
            pE = rE(OE);
          jE(pE && pE.exp && pE.auth_time && pE.iat, XE.auth, "internal-error");
          const lE = "object" === typeof pE.firebase ? pE.firebase : void 0,
            UE = null === lE || void 0 === lE ? void 0 : lE.sign_in_provider;
          return {
            claims: pE,
            token: OE,
            authTime: nE(kE(pE.auth_time)),
            issuedAtTime: nE(kE(pE.iat)),
            expirationTime: nE(kE(pE.exp)),
            signInProvider: UE || null,
            signInSecondFactor: (null === lE || void 0 === lE ? void 0 : lE.sign_in_second_factor) || null
          }
        }

        function kE(EE) {
          return 1e3 * Number(EE)
        }

        function rE(EE) {
          const [mE, XE, OE] = EE.split(".");
          if (void 0 === mE || void 0 === XE || void 0 === OE) return JE("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const EE = (0, uE.q)(XE);
            return EE ? JSON.parse(EE) : (JE("Failed to decode base64 JWT payload"), null)
          } catch (pE) {
            return JE("Caught error parsing JWT payload as JSON", null === pE || void 0 === pE ? void 0 : pE.toString()), null
          }
        }
        async function ZE(EE, mE) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return mE;
          try {
            return await mE
          } catch (XE) {
            throw XE instanceof uE.i && function(EE) {
              let {
                code: mE
              } = EE;
              return "auth/user-disabled" === mE || "auth/user-token-expired" === mE
            }(XE) && EE.auth.currentUser === EE && await EE.auth.signOut(), XE
          }
        }
        class dE {
          constructor(EE) {
            this.user = EE, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(EE) {
            var mE;
            if (EE) {
              const EE = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), EE
            } {
              this.errorBackoff = 3e4;
              const EE = (null !== (mE = this.user.stsTokenManager.expirationTime) && void 0 !== mE ? mE : 0) - Date.now() - 3e5;
              return Math.max(0, EE)
            }
          }
          schedule() {
            let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const mE = this.getInterval(EE);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), mE)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (EE) {
              return void("auth/network-request-failed" === (null === EE || void 0 === EE ? void 0 : EE.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class aE {
          constructor(EE, mE) {
            this.createdAt = EE, this.lastLoginAt = mE, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = nE(this.lastLoginAt), this.creationTime = nE(this.createdAt)
          }
          _copy(EE) {
            this.createdAt = EE.createdAt, this.lastLoginAt = EE.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function tE(EE) {
          var mE;
          const XE = EE.auth,
            uE = await EE.getIdToken(),
            OE = await ZE(EE, async function(EE, mE) {
              return xE(EE, "POST", "/v1/accounts:lookup", mE)
            }(XE, {
              idToken: uE
            }));
          jE(null === OE || void 0 === OE ? void 0 : OE.users.length, XE, "internal-error");
          const lE = OE.users[0];
          EE._notifyReloadListener(lE);
          const UE = (null === (mE = lE.providerUserInfo) || void 0 === mE ? void 0 : mE.length) ? lE.providerUserInfo.map((EE => {
            var {
              providerId: mE
            } = EE, XE = pE(EE, ["providerId"]);
            return {
              providerId: mE,
              uid: XE.rawId || "",
              displayName: XE.displayName || null,
              email: XE.email || null,
              phoneNumber: XE.phoneNumber || null,
              photoURL: XE.photoUrl || null
            }
          })) : [];
          const DE = (qE = EE.providerData, CE = UE, [...qE.filter((EE => !CE.some((mE => mE.providerId === EE.providerId)))), ...CE]);
          var qE, CE;
          const IE = EE.isAnonymous,
            cE = !(EE.email && lE.passwordHash) && !(null === DE || void 0 === DE ? void 0 : DE.length),
            LE = !!IE && cE,
            ME = {
              uid: lE.localId,
              displayName: lE.displayName || null,
              photoURL: lE.photoUrl || null,
              email: lE.email || null,
              emailVerified: lE.emailVerified || !1,
              phoneNumber: lE.phoneNumber || null,
              tenantId: lE.tenantId || null,
              providerData: DE,
              metadata: new aE(lE.createdAt, lE.lastLoginAt),
              isAnonymous: LE
            };
          Object.assign(EE, ME)
        }
        async function Em(EE) {
          const mE = (0, uE.L)(EE);
          await tE(mE), await mE.auth._persistUserIfCurrent(mE), mE.auth._notifyListenersIfCurrent(mE)
        }
        class mm {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(EE) {
            jE(EE.idToken, "internal-error"), jE("undefined" !== typeof EE.idToken, "internal-error"), jE("undefined" !== typeof EE.refreshToken, "internal-error");
            const mE = "expiresIn" in EE && "undefined" !== typeof EE.expiresIn ? Number(EE.expiresIn) : function(EE) {
              const mE = rE(EE);
              return jE(mE, "internal-error"), jE("undefined" !== typeof mE.exp, "internal-error"), jE("undefined" !== typeof mE.iat, "internal-error"), Number(mE.exp) - Number(mE.iat)
            }(EE.idToken);
            this.updateTokensAndExpiration(EE.idToken, EE.refreshToken, mE)
          }
          async getToken(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return jE(!this.accessToken || this.refreshToken, EE, "user-token-expired"), mE || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(EE, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(EE, mE) {
            const {
              accessToken: XE,
              refreshToken: OE,
              expiresIn: pE
            } = await async function(EE, mE) {
              const XE = await NE(EE, {}, (async () => {
                const XE = (0, uE.kb)({
                    grant_type: "refresh_token",
                    refresh_token: mE
                  }).slice(1),
                  {
                    tokenApiHost: OE,
                    apiKey: pE
                  } = EE.config,
                  lE = wE(EE, OE, "/v1/token", `key=${pE}`),
                  UE = await EE._getAdditionalHeaders();
                return UE["Content-Type"] = "application/x-www-form-urlencoded", fE.fetch()(lE, {
                  method: "POST",
                  headers: UE,
                  body: XE
                })
              }));
              return {
                accessToken: XE.access_token,
                expiresIn: XE.expires_in,
                refreshToken: XE.refresh_token
              }
            }(EE, mE);
            this.updateTokensAndExpiration(XE, OE, Number(pE))
          }
          updateTokensAndExpiration(EE, mE, XE) {
            this.refreshToken = mE || null, this.accessToken = EE || null, this.expirationTime = Date.now() + 1e3 * XE
          }
          static fromJSON(EE, mE) {
            const {
              refreshToken: XE,
              accessToken: uE,
              expirationTime: OE
            } = mE, pE = new mm;
            return XE && (jE("string" === typeof XE, "internal-error", {
              appName: EE
            }), pE.refreshToken = XE), uE && (jE("string" === typeof uE, "internal-error", {
              appName: EE
            }), pE.accessToken = uE), OE && (jE("number" === typeof OE, "internal-error", {
              appName: EE
            }), pE.expirationTime = OE), pE
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(EE) {
            this.accessToken = EE.accessToken, this.refreshToken = EE.refreshToken, this.expirationTime = EE.expirationTime
          }
          _clone() {
            return Object.assign(new mm, this.toJSON())
          }
          _performRefresh() {
            return zE("not implemented")
          }
        }

        function Xm(EE, mE) {
          jE("string" === typeof EE || "undefined" === typeof EE, "internal-error", {
            appName: mE
          })
        }
        class um {
          constructor(EE) {
            var {
              uid: mE,
              auth: XE,
              stsTokenManager: uE
            } = EE, OE = pE(EE, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new dE(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = mE, this.auth = XE, this.stsTokenManager = uE, this.accessToken = uE.accessToken, this.displayName = OE.displayName || null, this.email = OE.email || null, this.emailVerified = OE.emailVerified || !1, this.phoneNumber = OE.phoneNumber || null, this.photoURL = OE.photoURL || null, this.isAnonymous = OE.isAnonymous || !1, this.tenantId = OE.tenantId || null, this.providerData = OE.providerData ? [...OE.providerData] : [], this.metadata = new aE(OE.createdAt || void 0, OE.lastLoginAt || void 0)
          }
          async getIdToken(EE) {
            const mE = await ZE(this, this.stsTokenManager.getToken(this.auth, EE));
            return jE(mE, this.auth, "internal-error"), this.accessToken !== mE && (this.accessToken = mE, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), mE
          }
          getIdTokenResult(EE) {
            return YE(this, EE)
          }
          reload() {
            return Em(this)
          }
          _assign(EE) {
            this !== EE && (jE(this.uid === EE.uid, this.auth, "internal-error"), this.displayName = EE.displayName, this.photoURL = EE.photoURL, this.email = EE.email, this.emailVerified = EE.emailVerified, this.phoneNumber = EE.phoneNumber, this.isAnonymous = EE.isAnonymous, this.tenantId = EE.tenantId, this.providerData = EE.providerData.map((EE => Object.assign({}, EE))), this.metadata._copy(EE.metadata), this.stsTokenManager._assign(EE.stsTokenManager))
          }
          _clone(EE) {
            const mE = new um(Object.assign(Object.assign({}, this), {
              auth: EE,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return mE.metadata._copy(this.metadata), mE
          }
          _onReload(EE) {
            jE(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = EE, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(EE) {
            this.reloadListener ? this.reloadListener(EE) : this.reloadUserInfo = EE
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              XE = !1;
            EE.idToken && EE.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(EE), XE = !0), mE && await tE(this), await this.auth._persistUserIfCurrent(this), XE && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const EE = await this.getIdToken();
            return await ZE(this, async function(EE, mE) {
              return xE(EE, "POST", "/v1/accounts:delete", mE)
            }(this.auth, {
              idToken: EE
            })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut()
          }
          toJSON() {
            return Object.assign(Object.assign({
              uid: this.uid,
              email: this.email || void 0,
              emailVerified: this.emailVerified,
              displayName: this.displayName || void 0,
              isAnonymous: this.isAnonymous,
              photoURL: this.photoURL || void 0,
              phoneNumber: this.phoneNumber || void 0,
              tenantId: this.tenantId || void 0,
              providerData: this.providerData.map((EE => Object.assign({}, EE))),
              stsTokenManager: this.stsTokenManager.toJSON(),
              _redirectEventId: this._redirectEventId
            }, this.metadata.toJSON()), {
              apiKey: this.auth.config.apiKey,
              appName: this.auth.name
            })
          }
          get refreshToken() {
            return this.stsTokenManager.refreshToken || ""
          }
          static _fromJSON(EE, mE) {
            var XE, uE, OE, pE, lE, UE, DE, qE;
            const CE = null !== (XE = mE.displayName) && void 0 !== XE ? XE : void 0,
              IE = null !== (uE = mE.email) && void 0 !== uE ? uE : void 0,
              cE = null !== (OE = mE.phoneNumber) && void 0 !== OE ? OE : void 0,
              LE = null !== (pE = mE.photoURL) && void 0 !== pE ? pE : void 0,
              ME = null !== (lE = mE.tenantId) && void 0 !== lE ? lE : void 0,
              eE = null !== (UE = mE._redirectEventId) && void 0 !== UE ? UE : void 0,
              AE = null !== (DE = mE.createdAt) && void 0 !== DE ? DE : void 0,
              PE = null !== (qE = mE.lastLoginAt) && void 0 !== qE ? qE : void 0,
              {
                uid: oE,
                emailVerified: JE,
                isAnonymous: TE,
                providerData: yE,
                stsTokenManager: bE
              } = mE;
            jE(oE && bE, EE, "internal-error");
            const HE = mm.fromJSON(this.name, bE);
            jE("string" === typeof oE, EE, "internal-error"), Xm(CE, EE.name), Xm(IE, EE.name), jE("boolean" === typeof JE, EE, "internal-error"), jE("boolean" === typeof TE, EE, "internal-error"), Xm(cE, EE.name), Xm(LE, EE.name), Xm(ME, EE.name), Xm(eE, EE.name), Xm(AE, EE.name), Xm(PE, EE.name);
            const hE = new um({
              uid: oE,
              auth: EE,
              email: IE,
              emailVerified: JE,
              displayName: CE,
              isAnonymous: TE,
              photoURL: LE,
              phoneNumber: cE,
              tenantId: ME,
              stsTokenManager: HE,
              createdAt: AE,
              lastLoginAt: PE
            });
            return yE && Array.isArray(yE) && (hE.providerData = yE.map((EE => Object.assign({}, EE)))), eE && (hE._redirectEventId = eE), hE
          }
          static async _fromIdTokenResponse(EE, mE) {
            let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const uE = new mm;
            uE.updateFromServerResponse(mE);
            const OE = new um({
              uid: mE.localId,
              auth: EE,
              stsTokenManager: uE,
              isAnonymous: XE
            });
            return await tE(OE), OE
          }
        }
        const Om = new Map;

        function pm(EE) {
          QE(EE instanceof Function, "Expected a class definition");
          let mE = Om.get(EE);
          return mE ? (QE(mE instanceof EE, "Instance stored in cache mismatched with class"), mE) : (mE = new EE, Om.set(EE, mE), mE)
        }
        class lm {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(EE, mE) {
            this.storage[EE] = mE
          }
          async _get(EE) {
            const mE = this.storage[EE];
            return void 0 === mE ? null : mE
          }
          async _remove(EE) {
            delete this.storage[EE]
          }
          _addListener(EE, mE) {}
          _removeListener(EE, mE) {}
        }
        lm.type = "NONE";
        const Um = lm;

        function Dm(EE, mE, XE) {
          return `firebase:${EE}:${mE}:${XE}`
        }
        class qm {
          constructor(EE, mE, XE) {
            this.persistence = EE, this.auth = mE, this.userKey = XE;
            const {
              config: uE,
              name: OE
            } = this.auth;
            this.fullUserKey = Dm(this.userKey, uE.apiKey, OE), this.fullPersistenceKey = Dm("persistence", uE.apiKey, OE), this.boundEventHandler = mE._onStorageEvent.bind(mE), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(EE) {
            return this.persistence._set(this.fullUserKey, EE.toJSON())
          }
          async getCurrentUser() {
            const EE = await this.persistence._get(this.fullUserKey);
            return EE ? um._fromJSON(this.auth, EE) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(EE) {
            if (this.persistence === EE) return;
            const mE = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = EE, mE ? this.setCurrentUser(mE) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(EE, mE) {
            let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!mE.length) return new qm(pm(Um), EE, XE);
            const uE = (await Promise.all(mE.map((async EE => {
              if (await EE._isAvailable()) return EE
            })))).filter((EE => EE));
            let OE = uE[0] || pm(Um);
            const pE = Dm(XE, EE.config.apiKey, EE.name);
            let lE = null;
            for (const qE of mE) try {
              const mE = await qE._get(pE);
              if (mE) {
                const XE = um._fromJSON(EE, mE);
                qE !== OE && (lE = XE), OE = qE;
                break
              }
            } catch (DE) {}
            const UE = uE.filter((EE => EE._shouldAllowMigration));
            return OE._shouldAllowMigration && UE.length ? (OE = UE[0], lE && await OE._set(pE, lE.toJSON()), await Promise.all(mE.map((async EE => {
              if (EE !== OE) try {
                await EE._remove(pE)
              } catch (DE) {}
            }))), new qm(OE, EE, XE)) : new qm(OE, EE, XE)
          }
        }

        function Cm(EE) {
          const mE = EE.toLowerCase();
          if (mE.includes("opera/") || mE.includes("opr/") || mE.includes("opios/")) return "Opera";
          if (Mm(mE)) return "IEMobile";
          if (mE.includes("msie") || mE.includes("trident/")) return "IE";
          if (mE.includes("edge/")) return "Edge";
          if (Im(mE)) return "Firefox";
          if (mE.includes("silk/")) return "Silk";
          if (Am(mE)) return "Blackberry";
          if (Pm(mE)) return "Webos";
          if (cm(mE)) return "Safari";
          if ((mE.includes("chrome/") || Lm(mE)) && !mE.includes("edge/")) return "Chrome";
          if (em(mE)) return "Android";
          {
            const mE = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              XE = EE.match(mE);
            if (2 === (null === XE || void 0 === XE ? void 0 : XE.length)) return XE[1]
          }
          return "Other"
        }

        function Im() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, uE.N)();
          return /firefox\//i.test(EE)
        }

        function cm() {
          const EE = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, uE.N)()).toLowerCase();
          return EE.includes("safari/") && !EE.includes("chrome/") && !EE.includes("crios/") && !EE.includes("android")
        }

        function Lm() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, uE.N)();
          return /crios\//i.test(EE)
        }

        function Mm() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, uE.N)();
          return /iemobile/i.test(EE)
        }

        function em() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, uE.N)();
          return /android/i.test(EE)
        }

        function Am() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, uE.N)();
          return /blackberry/i.test(EE)
        }

        function Pm() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, uE.N)();
          return /webos/i.test(EE)
        }

        function om() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, uE.N)();
          return /iphone|ipad|ipod/i.test(EE) || /macintosh/i.test(EE) && /mobile/i.test(EE)
        }

        function Jm() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, uE.N)();
          return om(EE) || em(EE) || Pm(EE) || Am(EE) || /windows phone/i.test(EE) || Mm(EE)
        }

        function Tm(EE) {
          let mE, XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (EE) {
            case "Browser":
              mE = Cm((0, uE.N)());
              break;
            case "Worker":
              mE = `${Cm((0,uE.N)())}-${EE}`;
              break;
            default:
              mE = EE
          }
          const pE = XE.length ? XE.join(",") : "FirebaseCore-web";
          return `${mE}/JsCore/${OE.d}/${pE}`
        }
        async function ym(EE, mE) {
          return xE(EE, "GET", "/v2/recaptchaConfig", WE(EE, mE))
        }

        function bm(EE) {
          return void 0 !== EE && void 0 !== EE.getResponse
        }

        function Hm(EE) {
          return void 0 !== EE && void 0 !== EE.enterprise
        }
        class hm {
          constructor(EE) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === EE.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = EE.recaptchaKey.split("/")[3], this.emailPasswordEnabled = EE.recaptchaEnforcementState.some((EE => "EMAIL_PASSWORD_PROVIDER" === EE.provider && "OFF" !== EE.enforcementState))
          }
        }

        function jm(EE) {
          return new Promise(((mE, XE) => {
            const uE = document.createElement("script");
            uE.setAttribute("src", EE), uE.onload = mE, uE.onerror = EE => {
                const mE = yE("internal-error");
                mE.customData = EE, XE(mE)
              }, uE.type = "text/javascript", uE.charset = "UTF-8",
              function() {
                var EE, mE;
                return null !== (mE = null === (EE = document.getElementsByTagName("head")) || void 0 === EE ? void 0 : EE[0]) && void 0 !== mE ? mE : document
              }().appendChild(uE)
          }))
        }

        function zm(EE) {
          return `__${EE}${Math.floor(1e6*Math.random())}`
        }
        class Qm {
          constructor(EE) {
            this.type = "recaptcha-enterprise", this.auth = Rm(EE)
          }
          async verify() {
            let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function XE(mE, XE, uE) {
              const OE = window.grecaptcha;
              Hm(OE) ? OE.enterprise.ready((() => {
                OE.enterprise.execute(mE, {
                  action: EE
                }).then((EE => {
                  XE(EE)
                })).catch((() => {
                  XE("NO_RECAPTCHA")
                }))
              })) : uE(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((EE, uE) => {
              (async function(EE) {
                if (!mE) {
                  if (null == EE.tenantId && null != EE._agentRecaptchaConfig) return EE._agentRecaptchaConfig.siteKey;
                  if (null != EE.tenantId && void 0 !== EE._tenantRecaptchaConfigs[EE.tenantId]) return EE._tenantRecaptchaConfigs[EE.tenantId].siteKey
                }
                return new Promise((async (mE, XE) => {
                  ym(EE, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((uE => {
                    if (void 0 !== uE.recaptchaKey) {
                      const XE = new hm(uE);
                      return null == EE.tenantId ? EE._agentRecaptchaConfig = XE : EE._tenantRecaptchaConfigs[EE.tenantId] = XE, mE(XE.siteKey)
                    }
                    XE(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((EE => {
                    XE(EE)
                  }))
                }))
              })(this.auth).then((OE => {
                if (!mE && Hm(window.grecaptcha)) XE(OE, EE, uE);
                else {
                  if ("undefined" === typeof window) return void uE(new Error("RecaptchaVerifier is only supported in browser"));
                  jm("https://www.google.com/recaptcha/enterprise.js?render=" + OE).then((() => {
                    XE(OE, EE, uE)
                  })).catch((EE => {
                    uE(EE)
                  }))
                }
              })).catch((EE => {
                uE(EE)
              }))
            }))
          }
        }
        async function Sm(EE, mE, XE) {
          let uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const OE = new Qm(EE);
          let pE;
          try {
            pE = await OE.verify(XE)
          } catch (UE) {
            pE = await OE.verify(XE, !0)
          }
          const lE = Object.assign({}, mE);
          return uE ? Object.assign(lE, {
            captchaResp: pE
          }) : Object.assign(lE, {
            captchaResponse: pE
          }), Object.assign(lE, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(lE, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), lE
        }
        class im {
          constructor(EE) {
            this.auth = EE, this.queue = []
          }
          pushCallback(EE, mE) {
            const XE = mE => new Promise(((XE, uE) => {
              try {
                XE(EE(mE))
              } catch (OE) {
                uE(OE)
              }
            }));
            XE.onAbort = mE, this.queue.push(XE);
            const uE = this.queue.length - 1;
            return () => {
              this.queue[uE] = () => Promise.resolve()
            }
          }
          async runMiddleware(EE) {
            if (this.auth.currentUser === EE) return;
            const mE = [];
            try {
              for (const XE of this.queue) await XE(EE), XE.onAbort && mE.push(XE.onAbort)
            } catch (XE) {
              mE.reverse();
              for (const EE of mE) try {
                EE()
              } catch (uE) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === XE || void 0 === XE ? void 0 : XE.message
              })
            }
          }
        }
        class sm {
          constructor(EE, mE, XE, uE) {
            this.app = EE, this.heartbeatServiceProvider = mE, this.appCheckServiceProvider = XE, this.config = uE, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new Bm(this), this.idTokenSubscription = new Bm(this), this.beforeStateQueue = new im(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = AE, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = EE.name, this.clientVersion = uE.sdkClientVersion
          }
          _initializeWithPersistence(EE, mE) {
            return mE && (this._popupRedirectResolver = pm(mE)), this._initializationPromise = this.queue((async () => {
              var XE, uE;
              if (!this._deleted && (this.persistenceManager = await qm.create(this, EE), !this._deleted)) {
                if (null === (XE = this._popupRedirectResolver) || void 0 === XE ? void 0 : XE._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (OE) {}
                await this.initializeCurrentUser(mE), this.lastNotifiedUid = (null === (uE = this.currentUser) || void 0 === uE ? void 0 : uE.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const EE = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || EE ? this.currentUser && EE && this.currentUser.uid === EE.uid ? (this._currentUser._assign(EE), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(EE, !0) : void 0
          }
          async initializeCurrentUser(EE) {
            var mE;
            const XE = await this.assertedPersistence.getCurrentUser();
            let uE = XE,
              OE = !1;
            if (EE && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const XE = null === (mE = this.redirectUser) || void 0 === mE ? void 0 : mE._redirectEventId,
                pE = null === uE || void 0 === uE ? void 0 : uE._redirectEventId,
                lE = await this.tryRedirectSignIn(EE);
              XE && XE !== pE || !(null === lE || void 0 === lE ? void 0 : lE.user) || (uE = lE.user, OE = !0)
            }
            if (!uE) return this.directlySetCurrentUser(null);
            if (!uE._redirectEventId) {
              if (OE) try {
                await this.beforeStateQueue.runMiddleware(uE)
              } catch (pE) {
                uE = XE, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(pE)))
              }
              return uE ? this.reloadAndSetCurrentUserOrClear(uE) : this.directlySetCurrentUser(null)
            }
            return jE(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === uE._redirectEventId ? this.directlySetCurrentUser(uE) : this.reloadAndSetCurrentUserOrClear(uE)
          }
          async tryRedirectSignIn(EE) {
            let mE = null;
            try {
              mE = await this._popupRedirectResolver._completeRedirectFn(this, EE, !0)
            } catch (XE) {
              await this._setRedirectUser(null)
            }
            return mE
          }
          async reloadAndSetCurrentUserOrClear(EE) {
            try {
              await tE(EE)
            } catch (mE) {
              if ("auth/network-request-failed" !== (null === mE || void 0 === mE ? void 0 : mE.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(EE)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const EE = navigator;
              return EE.languages && EE.languages[0] || EE.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(EE) {
            const mE = EE ? (0, uE.L)(EE) : null;
            return mE && jE(mE.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(mE && mE._clone(this))
          }
          async _updateCurrentUser(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return EE && jE(this.tenantId === EE.tenantId, this, "tenant-id-mismatch"), mE || await this.beforeStateQueue.runMiddleware(EE), this.queue((async () => {
              await this.directlySetCurrentUser(EE), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(EE) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(pm(EE))
            }))
          }
          async initializeRecaptchaConfig() {
            const EE = await ym(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              mE = new hm(EE);
            if (null == this.tenantId ? this._agentRecaptchaConfig = mE : this._tenantRecaptchaConfigs[this.tenantId] = mE, mE.emailPasswordEnabled) {
              new Qm(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(EE) {
            this._errorFactory = new uE.h("auth", "Firebase", EE())
          }
          onAuthStateChanged(EE, mE, XE) {
            return this.registerStateListener(this.authStateSubscription, EE, mE, XE)
          }
          beforeAuthStateChanged(EE, mE) {
            return this.beforeStateQueue.pushCallback(EE, mE)
          }
          onIdTokenChanged(EE, mE, XE) {
            return this.registerStateListener(this.idTokenSubscription, EE, mE, XE)
          }
          toJSON() {
            var EE;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (EE = this._currentUser) || void 0 === EE ? void 0 : EE.toJSON()
            }
          }
          async _setRedirectUser(EE, mE) {
            const XE = await this.getOrInitRedirectPersistenceManager(mE);
            return null === EE ? XE.removeCurrentUser() : XE.setCurrentUser(EE)
          }
          async getOrInitRedirectPersistenceManager(EE) {
            if (!this.redirectPersistenceManager) {
              const mE = EE && pm(EE) || this._popupRedirectResolver;
              jE(mE, this, "argument-error"), this.redirectPersistenceManager = await qm.create(this, [pm(mE._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(EE) {
            var mE, XE;
            return this._isInitialized && await this.queue((async () => {})), (null === (mE = this._currentUser) || void 0 === mE ? void 0 : mE._redirectEventId) === EE ? this._currentUser : (null === (XE = this.redirectUser) || void 0 === XE ? void 0 : XE._redirectEventId) === EE ? this.redirectUser : null
          }
          async _persistUserIfCurrent(EE) {
            if (EE === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(EE)))
          }
          _notifyListenersIfCurrent(EE) {
            EE === this.currentUser && this.notifyAuthListeners()
          }
          _key() {
            return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`
          }
          _startProactiveRefresh() {
            this.isProactiveRefreshEnabled = !0, this.currentUser && this._currentUser._startProactiveRefresh()
          }
          _stopProactiveRefresh() {
            this.isProactiveRefreshEnabled = !1, this.currentUser && this._currentUser._stopProactiveRefresh()
          }
          get _currentUser() {
            return this.currentUser
          }
          notifyAuthListeners() {
            var EE, mE;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const XE = null !== (mE = null === (EE = this.currentUser) || void 0 === EE ? void 0 : EE.uid) && void 0 !== mE ? mE : null;
            this.lastNotifiedUid !== XE && (this.lastNotifiedUid = XE, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(EE, mE, XE, uE) {
            if (this._deleted) return () => {};
            const OE = "function" === typeof mE ? mE : mE.next.bind(mE),
              pE = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return jE(pE, this, "internal-error"), pE.then((() => OE(this.currentUser))), "function" === typeof mE ? EE.addObserver(mE, XE, uE) : EE.addObserver(mE)
          }
          async directlySetCurrentUser(EE) {
            this.currentUser && this.currentUser !== EE && this._currentUser._stopProactiveRefresh(), EE && this.isProactiveRefreshEnabled && EE._startProactiveRefresh(), this.currentUser = EE, EE ? await this.assertedPersistence.setCurrentUser(EE) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(EE) {
            return this.operations = this.operations.then(EE, EE), this.operations
          }
          get assertedPersistence() {
            return jE(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(EE) {
            EE && !this.frameworks.includes(EE) && (this.frameworks.push(EE), this.frameworks.sort(), this.clientVersion = Tm(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var EE;
            const mE = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (mE["X-Firebase-gmpid"] = this.app.options.appId);
            const XE = await (null === (EE = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === EE ? void 0 : EE.getHeartbeatsHeader());
            XE && (mE["X-Firebase-Client"] = XE);
            const uE = await this._getAppCheckToken();
            return uE && (mE["X-Firebase-AppCheck"] = uE), mE
          }
          async _getAppCheckToken() {
            var EE;
            const mE = await (null === (EE = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === EE ? void 0 : EE.getToken());
            return (null === mE || void 0 === mE ? void 0 : mE.error) && function(EE) {
              if (oE.logLevel <= lE.b.WARN) {
                for (var mE = arguments.length, XE = new Array(mE > 1 ? mE - 1 : 0), uE = 1; uE < mE; uE++) XE[uE - 1] = arguments[uE];
                oE.warn(`Auth (${OE.d}): ${EE}`, ...XE)
              }
            }(`Error while retrieving App Check token: ${mE.error}`), null === mE || void 0 === mE ? void 0 : mE.token
          }
        }

        function Rm(EE) {
          return (0, uE.L)(EE)
        }
        class Bm {
          constructor(EE) {
            this.auth = EE, this.observer = null, this.addObserver = (0, uE.x)((EE => this.observer = EE))
          }
          get next() {
            return jE(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function fm(EE, mE) {
          const XE = (0, OE.w)(EE, "auth");
          if (XE.isInitialized()) {
            const EE = XE.getImmediate(),
              OE = XE.getOptions();
            if ((0, uE.z)(OE, null !== mE && void 0 !== mE ? mE : {})) return EE;
            TE(EE, "already-initialized")
          }
          return XE.initialize({
            options: mE
          })
        }

        function Km(EE, mE, XE) {
          const uE = Rm(EE);
          jE(uE._canInitEmulator, uE, "emulator-config-failed"), jE(/^https?:\/\//.test(mE), uE, "invalid-emulator-scheme");
          const OE = !!(null === XE || void 0 === XE ? void 0 : XE.disableWarnings),
            pE = gm(mE),
            {
              host: lE,
              port: UE
            } = function(EE) {
              const mE = gm(EE),
                XE = /(\/\/)?([^?#/]+)/.exec(EE.substr(mE.length));
              if (!XE) return {
                host: "",
                port: null
              };
              const uE = XE[2].split("@").pop() || "",
                OE = /^(\[[^\]]+\])(:|$)/.exec(uE);
              if (OE) {
                const EE = OE[1];
                return {
                  host: EE,
                  port: Wm(uE.substr(EE.length + 1))
                }
              } {
                const [EE, mE] = uE.split(":");
                return {
                  host: EE,
                  port: Wm(mE)
                }
              }
            }(mE),
            DE = null === UE ? "" : `:${UE}`;
          uE.config.emulator = {
            url: `${pE}//${lE}${DE}/`
          }, uE.settings.appVerificationDisabledForTesting = !0, uE.emulatorConfig = Object.freeze({
            host: lE,
            port: UE,
            protocol: pE.replace(":", ""),
            options: Object.freeze({
              disableWarnings: OE
            })
          }), OE || function() {
            function EE() {
              const EE = document.createElement("p"),
                mE = EE.style;
              EE.innerText = "Running in emulator mode. Do not use with production credentials.", mE.position = "fixed", mE.width = "100%", mE.backgroundColor = "#ffffff", mE.border = ".1em solid #000000", mE.color = "#b50000", mE.bottom = "0px", mE.left = "0px", mE.margin = "0px", mE.zIndex = "10000", mE.textAlign = "center", EE.classList.add("firebase-emulator-warning"), document.body.appendChild(EE)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", EE) : EE())
          }()
        }

        function gm(EE) {
          const mE = EE.indexOf(":");
          return mE < 0 ? "" : EE.substr(0, mE + 1)
        }

        function Wm(EE) {
          if (!EE) return null;
          const mE = Number(EE);
          return isNaN(mE) ? null : mE
        }
        class xm {
          constructor(EE, mE) {
            this.providerId = EE, this.signInMethod = mE
          }
          toJSON() {
            return zE("not implemented")
          }
          _getIdTokenResponse(EE) {
            return zE("not implemented")
          }
          _linkToIdToken(EE, mE) {
            return zE("not implemented")
          }
          _getReauthenticationResolver(EE) {
            return zE("not implemented")
          }
        }
        async function Nm(EE, mE) {
          return xE(EE, "POST", "/v1/accounts:resetPassword", WE(EE, mE))
        }
        async function Fm(EE, mE) {
          return xE(EE, "POST", "/v1/accounts:update", mE)
        }
        async function wm(EE, mE) {
          return FE(EE, "POST", "/v1/accounts:signInWithPassword", WE(EE, mE))
        }
        async function Gm(EE, mE) {
          return xE(EE, "POST", "/v1/accounts:sendOobCode", WE(EE, mE))
        }
        async function nm(EE, mE) {
          return Gm(EE, mE)
        }
        async function Vm(EE, mE) {
          return Gm(EE, mE)
        }
        class Ym extends xm {
          constructor(EE, mE, XE) {
            let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", XE), this._email = EE, this._password = mE, this._tenantId = uE
          }
          static _fromEmailAndPassword(EE, mE) {
            return new Ym(EE, mE, "password")
          }
          static _fromEmailAndCode(EE, mE) {
            return new Ym(EE, mE, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(EE) {
            const mE = "string" === typeof EE ? JSON.parse(EE) : EE;
            if ((null === mE || void 0 === mE ? void 0 : mE.email) && (null === mE || void 0 === mE ? void 0 : mE.password)) {
              if ("password" === mE.signInMethod) return this._fromEmailAndPassword(mE.email, mE.password);
              if ("emailLink" === mE.signInMethod) return this._fromEmailAndCode(mE.email, mE.password, mE.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(EE) {
            var mE;
            switch (this.signInMethod) {
              case "password":
                const XE = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (mE = EE._getRecaptchaConfig()) || void 0 === mE ? void 0 : mE.emailPasswordEnabled) {
                  const mE = await Sm(EE, XE, "signInWithPassword");
                  return wm(EE, mE)
                }
                return wm(EE, XE).catch((async mE => {
                  if ("auth/missing-recaptcha-token" === mE.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const mE = await Sm(EE, XE, "signInWithPassword");
                    return wm(EE, mE)
                  }
                  return Promise.reject(mE)
                }));
              case "emailLink":
                return async function(EE, mE) {
                  return FE(EE, "POST", "/v1/accounts:signInWithEmailLink", WE(EE, mE))
                }(EE, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                TE(EE, "internal-error")
            }
          }
          async _linkToIdToken(EE, mE) {
            switch (this.signInMethod) {
              case "password":
                return Fm(EE, {
                  idToken: mE,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(EE, mE) {
                  return FE(EE, "POST", "/v1/accounts:signInWithEmailLink", WE(EE, mE))
                }(EE, {
                  idToken: mE,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                TE(EE, "internal-error")
            }
          }
          _getReauthenticationResolver(EE) {
            return this._getIdTokenResponse(EE)
          }
        }
        async function km(EE, mE) {
          return FE(EE, "POST", "/v1/accounts:signInWithIdp", WE(EE, mE))
        }
        class rm extends xm {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(EE) {
            const mE = new rm(EE.providerId, EE.signInMethod);
            return EE.idToken || EE.accessToken ? (EE.idToken && (mE.idToken = EE.idToken), EE.accessToken && (mE.accessToken = EE.accessToken), EE.nonce && !EE.pendingToken && (mE.nonce = EE.nonce), EE.pendingToken && (mE.pendingToken = EE.pendingToken)) : EE.oauthToken && EE.oauthTokenSecret ? (mE.accessToken = EE.oauthToken, mE.secret = EE.oauthTokenSecret) : TE("argument-error"), mE
          }
          toJSON() {
            return {
              idToken: this.idToken,
              accessToken: this.accessToken,
              secret: this.secret,
              nonce: this.nonce,
              pendingToken: this.pendingToken,
              providerId: this.providerId,
              signInMethod: this.signInMethod
            }
          }
          static fromJSON(EE) {
            const mE = "string" === typeof EE ? JSON.parse(EE) : EE,
              {
                providerId: XE,
                signInMethod: uE
              } = mE,
              OE = pE(mE, ["providerId", "signInMethod"]);
            if (!XE || !uE) return null;
            const lE = new rm(XE, uE);
            return lE.idToken = OE.idToken || void 0, lE.accessToken = OE.accessToken || void 0, lE.secret = OE.secret, lE.nonce = OE.nonce, lE.pendingToken = OE.pendingToken || null, lE
          }
          _getIdTokenResponse(EE) {
            return km(EE, this.buildRequest())
          }
          _linkToIdToken(EE, mE) {
            const XE = this.buildRequest();
            return XE.idToken = mE, km(EE, XE)
          }
          _getReauthenticationResolver(EE) {
            const mE = this.buildRequest();
            return mE.autoCreate = !1, km(EE, mE)
          }
          buildRequest() {
            const EE = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) EE.pendingToken = this.pendingToken;
            else {
              const mE = {};
              this.idToken && (mE.id_token = this.idToken), this.accessToken && (mE.access_token = this.accessToken), this.secret && (mE.oauth_token_secret = this.secret), mE.providerId = this.providerId, this.nonce && !this.pendingToken && (mE.nonce = this.nonce), EE.postBody = (0, uE.kb)(mE)
            }
            return EE
          }
        }
        const Zm = {
          USER_NOT_FOUND: "user-not-found"
        };
        class dm extends xm {
          constructor(EE) {
            super("phone", "phone"), this.params = EE
          }
          static _fromVerification(EE, mE) {
            return new dm({
              verificationId: EE,
              verificationCode: mE
            })
          }
          static _fromTokenResponse(EE, mE) {
            return new dm({
              phoneNumber: EE,
              temporaryProof: mE
            })
          }
          _getIdTokenResponse(EE) {
            return async function(EE, mE) {
              return FE(EE, "POST", "/v1/accounts:signInWithPhoneNumber", WE(EE, mE))
            }(EE, this._makeVerificationRequest())
          }
          _linkToIdToken(EE, mE) {
            return async function(EE, mE) {
              const XE = await FE(EE, "POST", "/v1/accounts:signInWithPhoneNumber", WE(EE, mE));
              if (XE.temporaryProof) throw vE(EE, "account-exists-with-different-credential", XE);
              return XE
            }(EE, Object.assign({
              idToken: mE
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(EE) {
            return async function(EE, mE) {
              return FE(EE, "POST", "/v1/accounts:signInWithPhoneNumber", WE(EE, Object.assign(Object.assign({}, mE), {
                operation: "REAUTH"
              })), Zm)
            }(EE, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: EE,
              phoneNumber: mE,
              verificationId: XE,
              verificationCode: uE
            } = this.params;
            return EE && mE ? {
              temporaryProof: EE,
              phoneNumber: mE
            } : {
              sessionInfo: XE,
              code: uE
            }
          }
          toJSON() {
            const EE = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (EE.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (EE.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (EE.verificationCode = this.params.verificationCode), this.params.verificationId && (EE.verificationId = this.params.verificationId), EE
          }
          static fromJSON(EE) {
            "string" === typeof EE && (EE = JSON.parse(EE));
            const {
              verificationId: mE,
              verificationCode: XE,
              phoneNumber: uE,
              temporaryProof: OE
            } = EE;
            return XE || mE || uE || OE ? new dm({
              verificationId: mE,
              verificationCode: XE,
              phoneNumber: uE,
              temporaryProof: OE
            }) : null
          }
        }
        class am {
          constructor(EE) {
            var mE, XE, OE, pE, lE, UE;
            const DE = (0, uE.ib)((0, uE.C)(EE)),
              qE = null !== (mE = DE.apiKey) && void 0 !== mE ? mE : null,
              CE = null !== (XE = DE.oobCode) && void 0 !== XE ? XE : null,
              IE = function(EE) {
                switch (EE) {
                  case "recoverEmail":
                    return "RECOVER_EMAIL";
                  case "resetPassword":
                    return "PASSWORD_RESET";
                  case "signIn":
                    return "EMAIL_SIGNIN";
                  case "verifyEmail":
                    return "VERIFY_EMAIL";
                  case "verifyAndChangeEmail":
                    return "VERIFY_AND_CHANGE_EMAIL";
                  case "revertSecondFactorAddition":
                    return "REVERT_SECOND_FACTOR_ADDITION";
                  default:
                    return null
                }
              }(null !== (OE = DE.mode) && void 0 !== OE ? OE : null);
            jE(qE && CE && IE, "argument-error"), this.apiKey = qE, this.operation = IE, this.code = CE, this.continueUrl = null !== (pE = DE.continueUrl) && void 0 !== pE ? pE : null, this.languageCode = null !== (lE = DE.languageCode) && void 0 !== lE ? lE : null, this.tenantId = null !== (UE = DE.tenantId) && void 0 !== UE ? UE : null
          }
          static parseLink(EE) {
            const mE = function(EE) {
              const mE = (0, uE.ib)((0, uE.C)(EE)).link,
                XE = mE ? (0, uE.ib)((0, uE.C)(mE)).deep_link_id : null,
                OE = (0, uE.ib)((0, uE.C)(EE)).deep_link_id;
              return (OE ? (0, uE.ib)((0, uE.C)(OE)).link : null) || OE || XE || mE || EE
            }(EE);
            try {
              return new am(mE)
            } catch (XE) {
              return null
            }
          }
        }

        function tm(EE) {
          return am.parseLink(EE)
        }
        class EX {
          constructor() {
            this.providerId = EX.PROVIDER_ID
          }
          static credential(EE, mE) {
            return Ym._fromEmailAndPassword(EE, mE)
          }
          static credentialWithLink(EE, mE) {
            const XE = am.parseLink(mE);
            return jE(XE, "argument-error"), Ym._fromEmailAndCode(EE, XE.code, XE.tenantId)
          }
        }
        EX.PROVIDER_ID = "password", EX.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", EX.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class mX {
          constructor(EE) {
            this.providerId = EE, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(EE) {
            this.defaultLanguageCode = EE
          }
          setCustomParameters(EE) {
            return this.customParameters = EE, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class XX extends mX {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(EE) {
            return this.scopes.includes(EE) || this.scopes.push(EE), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class uX extends XX {
          static credentialFromJSON(EE) {
            const mE = "string" === typeof EE ? JSON.parse(EE) : EE;
            return jE("providerId" in mE && "signInMethod" in mE, "argument-error"), rm._fromParams(mE)
          }
          credential(EE) {
            return this._credential(Object.assign(Object.assign({}, EE), {
              nonce: EE.rawNonce
            }))
          }
          _credential(EE) {
            return jE(EE.idToken || EE.accessToken, "argument-error"), rm._fromParams(Object.assign(Object.assign({}, EE), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(EE) {
            return uX.oauthCredentialFromTaggedObject(EE)
          }
          static credentialFromError(EE) {
            return uX.oauthCredentialFromTaggedObject(EE.customData || {})
          }
          static oauthCredentialFromTaggedObject(EE) {
            let {
              _tokenResponse: mE
            } = EE;
            if (!mE) return null;
            const {
              oauthIdToken: XE,
              oauthAccessToken: uE,
              oauthTokenSecret: OE,
              pendingToken: pE,
              nonce: lE,
              providerId: UE
            } = mE;
            if (!uE && !OE && !XE && !pE) return null;
            if (!UE) return null;
            try {
              return new uX(UE)._credential({
                idToken: XE,
                accessToken: uE,
                nonce: lE,
                pendingToken: pE
              })
            } catch (DE) {
              return null
            }
          }
        }
        class OX extends XX {
          constructor() {
            super("facebook.com")
          }
          static credential(EE) {
            return rm._fromParams({
              providerId: OX.PROVIDER_ID,
              signInMethod: OX.FACEBOOK_SIGN_IN_METHOD,
              accessToken: EE
            })
          }
          static credentialFromResult(EE) {
            return OX.credentialFromTaggedObject(EE)
          }
          static credentialFromError(EE) {
            return OX.credentialFromTaggedObject(EE.customData || {})
          }
          static credentialFromTaggedObject(EE) {
            let {
              _tokenResponse: mE
            } = EE;
            if (!mE || !("oauthAccessToken" in mE)) return null;
            if (!mE.oauthAccessToken) return null;
            try {
              return OX.credential(mE.oauthAccessToken)
            } catch (XE) {
              return null
            }
          }
        }
        OX.FACEBOOK_SIGN_IN_METHOD = "facebook.com", OX.PROVIDER_ID = "facebook.com";
        class pX extends XX {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(EE, mE) {
            return rm._fromParams({
              providerId: pX.PROVIDER_ID,
              signInMethod: pX.GOOGLE_SIGN_IN_METHOD,
              idToken: EE,
              accessToken: mE
            })
          }
          static credentialFromResult(EE) {
            return pX.credentialFromTaggedObject(EE)
          }
          static credentialFromError(EE) {
            return pX.credentialFromTaggedObject(EE.customData || {})
          }
          static credentialFromTaggedObject(EE) {
            let {
              _tokenResponse: mE
            } = EE;
            if (!mE) return null;
            const {
              oauthIdToken: XE,
              oauthAccessToken: uE
            } = mE;
            if (!XE && !uE) return null;
            try {
              return pX.credential(XE, uE)
            } catch (OE) {
              return null
            }
          }
        }
        pX.GOOGLE_SIGN_IN_METHOD = "google.com", pX.PROVIDER_ID = "google.com";
        class lX extends XX {
          constructor() {
            super("github.com")
          }
          static credential(EE) {
            return rm._fromParams({
              providerId: lX.PROVIDER_ID,
              signInMethod: lX.GITHUB_SIGN_IN_METHOD,
              accessToken: EE
            })
          }
          static credentialFromResult(EE) {
            return lX.credentialFromTaggedObject(EE)
          }
          static credentialFromError(EE) {
            return lX.credentialFromTaggedObject(EE.customData || {})
          }
          static credentialFromTaggedObject(EE) {
            let {
              _tokenResponse: mE
            } = EE;
            if (!mE || !("oauthAccessToken" in mE)) return null;
            if (!mE.oauthAccessToken) return null;
            try {
              return lX.credential(mE.oauthAccessToken)
            } catch (XE) {
              return null
            }
          }
        }
        lX.GITHUB_SIGN_IN_METHOD = "github.com", lX.PROVIDER_ID = "github.com";
        class UX extends xm {
          constructor(EE, mE) {
            super(EE, EE), this.pendingToken = mE
          }
          _getIdTokenResponse(EE) {
            return km(EE, this.buildRequest())
          }
          _linkToIdToken(EE, mE) {
            const XE = this.buildRequest();
            return XE.idToken = mE, km(EE, XE)
          }
          _getReauthenticationResolver(EE) {
            const mE = this.buildRequest();
            return mE.autoCreate = !1, km(EE, mE)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(EE) {
            const mE = "string" === typeof EE ? JSON.parse(EE) : EE,
              {
                providerId: XE,
                signInMethod: uE,
                pendingToken: OE
              } = mE;
            return XE && uE && OE && XE === uE ? new UX(XE, OE) : null
          }
          static _create(EE, mE) {
            return new UX(EE, mE)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class DX extends mX {
          constructor(EE) {
            jE(EE.startsWith("saml."), "argument-error"), super(EE)
          }
          static credentialFromResult(EE) {
            return DX.samlCredentialFromTaggedObject(EE)
          }
          static credentialFromError(EE) {
            return DX.samlCredentialFromTaggedObject(EE.customData || {})
          }
          static credentialFromJSON(EE) {
            const mE = UX.fromJSON(EE);
            return jE(mE, "argument-error"), mE
          }
          static samlCredentialFromTaggedObject(EE) {
            let {
              _tokenResponse: mE
            } = EE;
            if (!mE) return null;
            const {
              pendingToken: XE,
              providerId: uE
            } = mE;
            if (!XE || !uE) return null;
            try {
              return UX._create(uE, XE)
            } catch (OE) {
              return null
            }
          }
        }
        class qX extends XX {
          constructor() {
            super("twitter.com")
          }
          static credential(EE, mE) {
            return rm._fromParams({
              providerId: qX.PROVIDER_ID,
              signInMethod: qX.TWITTER_SIGN_IN_METHOD,
              oauthToken: EE,
              oauthTokenSecret: mE
            })
          }
          static credentialFromResult(EE) {
            return qX.credentialFromTaggedObject(EE)
          }
          static credentialFromError(EE) {
            return qX.credentialFromTaggedObject(EE.customData || {})
          }
          static credentialFromTaggedObject(EE) {
            let {
              _tokenResponse: mE
            } = EE;
            if (!mE) return null;
            const {
              oauthAccessToken: XE,
              oauthTokenSecret: uE
            } = mE;
            if (!XE || !uE) return null;
            try {
              return qX.credential(XE, uE)
            } catch (OE) {
              return null
            }
          }
        }
        async function CX(EE, mE) {
          return FE(EE, "POST", "/v1/accounts:signUp", WE(EE, mE))
        }
        qX.TWITTER_SIGN_IN_METHOD = "twitter.com", qX.PROVIDER_ID = "twitter.com";
        class IX {
          constructor(EE) {
            this.user = EE.user, this.providerId = EE.providerId, this._tokenResponse = EE._tokenResponse, this.operationType = EE.operationType
          }
          static async _fromIdTokenResponse(EE, mE, XE) {
            let uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const OE = await um._fromIdTokenResponse(EE, XE, uE),
              pE = cX(XE);
            return new IX({
              user: OE,
              providerId: pE,
              _tokenResponse: XE,
              operationType: mE
            })
          }
          static async _forOperation(EE, mE, XE) {
            await EE._updateTokensIfNecessary(XE, !0);
            const uE = cX(XE);
            return new IX({
              user: EE,
              providerId: uE,
              _tokenResponse: XE,
              operationType: mE
            })
          }
        }

        function cX(EE) {
          return EE.providerId ? EE.providerId : "phoneNumber" in EE ? "phone" : null
        }
        async function LX(EE) {
          var mE;
          const XE = Rm(EE);
          if (await XE._initializationPromise, null === (mE = XE.currentUser) || void 0 === mE ? void 0 : mE.isAnonymous) return new IX({
            user: XE.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const uE = await CX(XE, {
              returnSecureToken: !0
            }),
            OE = await IX._fromIdTokenResponse(XE, "signIn", uE, !0);
          return await XE._updateCurrentUser(OE.user), OE
        }
        class MX extends uE.i {
          constructor(EE, mE, XE, uE) {
            var OE;
            super(mE.code, mE.message), this.operationType = XE, this.user = uE, Object.setPrototypeOf(this, MX.prototype), this.customData = {
              appName: EE.name,
              tenantId: null !== (OE = EE.tenantId) && void 0 !== OE ? OE : void 0,
              _serverResponse: mE.customData._serverResponse,
              operationType: XE
            }
          }
          static _fromErrorAndOperation(EE, mE, XE, uE) {
            return new MX(EE, mE, XE, uE)
          }
        }

        function eX(EE, mE, XE, uE) {
          return ("reauthenticate" === mE ? XE._getReauthenticationResolver(EE) : XE._getIdTokenResponse(EE)).catch((XE => {
            if ("auth/multi-factor-auth-required" === XE.code) throw MX._fromErrorAndOperation(EE, XE, mE, uE);
            throw XE
          }))
        }

        function AX(EE) {
          return new Set(EE.map((EE => {
            let {
              providerId: mE
            } = EE;
            return mE
          })).filter((EE => !!EE)))
        }
        async function PX(EE, mE) {
          const XE = (0, uE.L)(EE);
          await JX(!0, XE, mE);
          const {
            providerUserInfo: OE
          } = await async function(EE, mE) {
            return xE(EE, "POST", "/v1/accounts:update", mE)
          }(XE.auth, {
            idToken: await XE.getIdToken(),
            deleteProvider: [mE]
          }), pE = AX(OE || []);
          return XE.providerData = XE.providerData.filter((EE => pE.has(EE.providerId))), pE.has("phone") || (XE.phoneNumber = null), await XE.auth._persistUserIfCurrent(XE), XE
        }
        async function oX(EE, mE) {
          let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const uE = await ZE(EE, mE._linkToIdToken(EE.auth, await EE.getIdToken()), XE);
          return IX._forOperation(EE, "link", uE)
        }
        async function JX(EE, mE, XE) {
          await tE(mE);
          const uE = !1 === EE ? "provider-already-linked" : "no-such-provider";
          jE(AX(mE.providerData).has(XE) === EE, mE.auth, uE)
        }
        async function TX(EE, mE) {
          let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: uE
          } = EE, OE = "reauthenticate";
          try {
            const pE = await ZE(EE, eX(uE, OE, mE, EE), XE);
            jE(pE.idToken, uE, "internal-error");
            const lE = rE(pE.idToken);
            jE(lE, uE, "internal-error");
            const {
              sub: UE
            } = lE;
            return jE(EE.uid === UE, uE, "user-mismatch"), IX._forOperation(EE, OE, pE)
          } catch (pE) {
            throw "auth/user-not-found" === (null === pE || void 0 === pE ? void 0 : pE.code) && TE(uE, "user-mismatch"), pE
          }
        }
        async function yX(EE, mE) {
          let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const uE = "signIn",
            OE = await eX(EE, uE, mE),
            pE = await IX._fromIdTokenResponse(EE, uE, OE);
          return XE || await EE._updateCurrentUser(pE.user), pE
        }
        async function bX(EE, mE) {
          return yX(Rm(EE), mE)
        }
        async function HX(EE, mE) {
          const XE = (0, uE.L)(EE);
          return await JX(!1, XE, mE.providerId), oX(XE, mE)
        }
        async function hX(EE, mE) {
          return TX((0, uE.L)(EE), mE)
        }
        async function jX(EE, mE) {
          const XE = Rm(EE),
            uE = await async function(EE, mE) {
              return FE(EE, "POST", "/v1/accounts:signInWithCustomToken", WE(EE, mE))
            }(XE, {
              token: mE,
              returnSecureToken: !0
            }), OE = await IX._fromIdTokenResponse(XE, "signIn", uE);
          return await XE._updateCurrentUser(OE.user), OE
        }
        class zX {
          constructor(EE, mE) {
            this.factorId = EE, this.uid = mE.mfaEnrollmentId, this.enrollmentTime = new Date(mE.enrolledAt).toUTCString(), this.displayName = mE.displayName
          }
          static _fromServerResponse(EE, mE) {
            return "phoneInfo" in mE ? QX._fromServerResponse(EE, mE) : "totpInfo" in mE ? SX._fromServerResponse(EE, mE) : TE(EE, "internal-error")
          }
        }
        class QX extends zX {
          constructor(EE) {
            super("phone", EE), this.phoneNumber = EE.phoneInfo
          }
          static _fromServerResponse(EE, mE) {
            return new QX(mE)
          }
        }
        class SX extends zX {
          constructor(EE) {
            super("totp", EE)
          }
          static _fromServerResponse(EE, mE) {
            return new SX(mE)
          }
        }

        function iX(EE, mE, XE) {
          var uE;
          jE((null === (uE = XE.url) || void 0 === uE ? void 0 : uE.length) > 0, EE, "invalid-continue-uri"), jE("undefined" === typeof XE.dynamicLinkDomain || XE.dynamicLinkDomain.length > 0, EE, "invalid-dynamic-link-domain"), mE.continueUrl = XE.url, mE.dynamicLinkDomain = XE.dynamicLinkDomain, mE.canHandleCodeInApp = XE.handleCodeInApp, XE.iOS && (jE(XE.iOS.bundleId.length > 0, EE, "missing-ios-bundle-id"), mE.iOSBundleId = XE.iOS.bundleId), XE.android && (jE(XE.android.packageName.length > 0, EE, "missing-android-pkg-name"), mE.androidInstallApp = XE.android.installApp, mE.androidMinimumVersionCode = XE.android.minimumVersion, mE.androidPackageName = XE.android.packageName)
        }
        async function sX(EE, mE, XE) {
          var uE;
          const OE = Rm(EE),
            pE = {
              requestType: "PASSWORD_RESET",
              email: mE,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (uE = OE._getRecaptchaConfig()) || void 0 === uE ? void 0 : uE.emailPasswordEnabled) {
            const EE = await Sm(OE, pE, "getOobCode", !0);
            XE && iX(OE, EE, XE), await nm(OE, EE)
          } else XE && iX(OE, pE, XE), await nm(OE, pE).catch((async EE => {
            if ("auth/missing-recaptcha-token" !== EE.code) return Promise.reject(EE);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const EE = await Sm(OE, pE, "getOobCode", !0);
              XE && iX(OE, EE, XE), await nm(OE, EE)
            }
          }))
        }
        async function RX(EE, mE, XE) {
          await Nm((0, uE.L)(EE), {
            oobCode: mE,
            newPassword: XE
          })
        }
        async function BX(EE, mE) {
          await async function(EE, mE) {
            return xE(EE, "POST", "/v1/accounts:update", WE(EE, mE))
          }((0, uE.L)(EE), {
            oobCode: mE
          })
        }
        async function fX(EE, mE) {
          const XE = (0, uE.L)(EE),
            OE = await Nm(XE, {
              oobCode: mE
            }),
            pE = OE.requestType;
          switch (jE(pE, XE, "internal-error"), pE) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              jE(OE.newEmail, XE, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              jE(OE.mfaInfo, XE, "internal-error");
            default:
              jE(OE.email, XE, "internal-error")
          }
          let lE = null;
          return OE.mfaInfo && (lE = zX._fromServerResponse(Rm(XE), OE.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === OE.requestType ? OE.newEmail : OE.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === OE.requestType ? OE.email : OE.newEmail) || null,
              multiFactorInfo: lE
            },
            operation: pE
          }
        }
        async function KX(EE, mE) {
          const {
            data: XE
          } = await fX((0, uE.L)(EE), mE);
          return XE.email
        }
        async function gX(EE, mE, XE) {
          var uE;
          const OE = Rm(EE),
            pE = {
              returnSecureToken: !0,
              email: mE,
              password: XE,
              clientType: "CLIENT_TYPE_WEB"
            };
          let lE;
          if (null === (uE = OE._getRecaptchaConfig()) || void 0 === uE ? void 0 : uE.emailPasswordEnabled) {
            const EE = await Sm(OE, pE, "signUpPassword");
            lE = CX(OE, EE)
          } else lE = CX(OE, pE).catch((async EE => {
            if ("auth/missing-recaptcha-token" === EE.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const EE = await Sm(OE, pE, "signUpPassword");
              return CX(OE, EE)
            }
            return Promise.reject(EE)
          }));
          const UE = await lE.catch((EE => Promise.reject(EE))),
            DE = await IX._fromIdTokenResponse(OE, "signIn", UE);
          return await OE._updateCurrentUser(DE.user), DE
        }

        function WX(EE, mE, XE) {
          return bX((0, uE.L)(EE), EX.credential(mE, XE))
        }
        async function xX(EE, mE, XE) {
          var uE;
          const OE = Rm(EE),
            pE = {
              requestType: "EMAIL_SIGNIN",
              email: mE,
              clientType: "CLIENT_TYPE_WEB"
            };

          function lE(EE, mE) {
            jE(mE.handleCodeInApp, OE, "argument-error"), mE && iX(OE, EE, mE)
          }
          if (null === (uE = OE._getRecaptchaConfig()) || void 0 === uE ? void 0 : uE.emailPasswordEnabled) {
            const EE = await Sm(OE, pE, "getOobCode", !0);
            lE(EE, XE), await Vm(OE, EE)
          } else lE(pE, XE), await Vm(OE, pE).catch((async EE => {
            if ("auth/missing-recaptcha-token" !== EE.code) return Promise.reject(EE);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const EE = await Sm(OE, pE, "getOobCode", !0);
              lE(EE, XE), await Vm(OE, EE)
            }
          }))
        }

        function NX(EE, mE) {
          const XE = am.parseLink(mE);
          return "EMAIL_SIGNIN" === (null === XE || void 0 === XE ? void 0 : XE.operation)
        }
        async function FX(EE, mE, XE) {
          const OE = (0, uE.L)(EE),
            pE = EX.credentialWithLink(mE, XE || SE());
          return jE(pE._tenantId === (OE.tenantId || null), OE, "tenant-id-mismatch"), bX(OE, pE)
        }
        async function wX(EE, mE) {
          const XE = {
              identifier: mE,
              continueUri: iE() ? SE() : "http://localhost"
            },
            {
              signinMethods: OE
            } = await async function(EE, mE) {
              return xE(EE, "POST", "/v1/accounts:createAuthUri", WE(EE, mE))
            }((0, uE.L)(EE), XE);
          return OE || []
        }
        async function GX(EE, mE) {
          const XE = (0, uE.L)(EE),
            OE = {
              requestType: "VERIFY_EMAIL",
              idToken: await EE.getIdToken()
            };
          mE && iX(XE.auth, OE, mE);
          const {
            email: pE
          } = await async function(EE, mE) {
            return Gm(EE, mE)
          }(XE.auth, OE);
          pE !== EE.email && await EE.reload()
        }
        async function vX(EE, mE, XE) {
          const OE = (0, uE.L)(EE),
            pE = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await EE.getIdToken(),
              newEmail: mE
            };
          XE && iX(OE.auth, pE, XE);
          const {
            email: lE
          } = await async function(EE, mE) {
            return Gm(EE, mE)
          }(OE.auth, pE);
          lE !== EE.email && await EE.reload()
        }
        async function nX(EE, mE) {
          let {
            displayName: XE,
            photoURL: OE
          } = mE;
          if (void 0 === XE && void 0 === OE) return;
          const pE = (0, uE.L)(EE),
            lE = {
              idToken: await pE.getIdToken(),
              displayName: XE,
              photoUrl: OE,
              returnSecureToken: !0
            },
            UE = await ZE(pE, async function(EE, mE) {
              return xE(EE, "POST", "/v1/accounts:update", mE)
            }(pE.auth, lE));
          pE.displayName = UE.displayName || null, pE.photoURL = UE.photoUrl || null;
          const DE = pE.providerData.find((EE => {
            let {
              providerId: mE
            } = EE;
            return "password" === mE
          }));
          DE && (DE.displayName = pE.displayName, DE.photoURL = pE.photoURL), await pE._updateTokensIfNecessary(UE)
        }

        function VX(EE, mE) {
          return kX((0, uE.L)(EE), mE, null)
        }

        function YX(EE, mE) {
          return kX((0, uE.L)(EE), null, mE)
        }
        async function kX(EE, mE, XE) {
          const {
            auth: uE
          } = EE, OE = {
            idToken: await EE.getIdToken(),
            returnSecureToken: !0
          };
          mE && (OE.email = mE), XE && (OE.password = XE);
          const pE = await ZE(EE, Fm(uE, OE));
          await EE._updateTokensIfNecessary(pE, !0)
        }
        class rX {
          constructor(EE, mE) {
            let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = EE, this.providerId = mE, this.profile = XE
          }
        }
        class ZX extends rX {
          constructor(EE, mE, XE, uE) {
            super(EE, mE, XE), this.username = uE
          }
        }
        class dX extends rX {
          constructor(EE, mE) {
            super(EE, "facebook.com", mE)
          }
        }
        class aX extends ZX {
          constructor(EE, mE) {
            super(EE, "github.com", mE, "string" === typeof(null === mE || void 0 === mE ? void 0 : mE.login) ? null === mE || void 0 === mE ? void 0 : mE.login : null)
          }
        }
        class tX extends rX {
          constructor(EE, mE) {
            super(EE, "google.com", mE)
          }
        }
        class Eu extends ZX {
          constructor(EE, mE, XE) {
            super(EE, "twitter.com", mE, XE)
          }
        }

        function mu(EE) {
          const {
            user: mE,
            _tokenResponse: XE
          } = EE;
          return mE.isAnonymous && !XE ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(EE) {
            var mE, XE;
            if (!EE) return null;
            const {
              providerId: uE
            } = EE, OE = EE.rawUserInfo ? JSON.parse(EE.rawUserInfo) : {}, pE = EE.isNewUser || "identitytoolkit#SignupNewUserResponse" === EE.kind;
            if (!uE && (null === EE || void 0 === EE ? void 0 : EE.idToken)) {
              const uE = null === (XE = null === (mE = rE(EE.idToken)) || void 0 === mE ? void 0 : mE.firebase) || void 0 === XE ? void 0 : XE.sign_in_provider;
              if (uE) return new rX(pE, "anonymous" !== uE && "custom" !== uE ? uE : null)
            }
            if (!uE) return null;
            switch (uE) {
              case "facebook.com":
                return new dX(pE, OE);
              case "github.com":
                return new aX(pE, OE);
              case "google.com":
                return new tX(pE, OE);
              case "twitter.com":
                return new Eu(pE, OE, EE.screenName || null);
              case "custom":
              case "anonymous":
                return new rX(pE, null);
              default:
                return new rX(pE, uE, OE)
            }
          }(XE)
        }

        function Xu(EE, mE) {
          return (0, uE.L)(EE).setPersistence(mE)
        }

        function uu(EE) {
          return Rm(EE).initializeRecaptchaConfig()
        }

        function Ou(EE, mE, XE, OE) {
          return (0, uE.L)(EE).onIdTokenChanged(mE, XE, OE)
        }

        function pu(EE, mE, XE) {
          return (0, uE.L)(EE).beforeAuthStateChanged(mE, XE)
        }

        function lu(EE, mE, XE, OE) {
          return (0, uE.L)(EE).onAuthStateChanged(mE, XE, OE)
        }

        function Uu(EE) {
          (0, uE.L)(EE).useDeviceLanguage()
        }

        function Du(EE, mE) {
          return (0, uE.L)(EE).updateCurrentUser(mE)
        }

        function qu(EE) {
          return (0, uE.L)(EE).signOut()
        }
        async function Cu(EE) {
          return (0, uE.L)(EE).delete()
        }
        class Iu {
          constructor(EE, mE, XE) {
            this.type = EE, this.credential = mE, this.auth = XE
          }
          static _fromIdtoken(EE, mE) {
            return new Iu("enroll", EE, mE)
          }
          static _fromMfaPendingCredential(EE) {
            return new Iu("signin", EE)
          }
          toJSON() {
            const EE = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [EE]: this.credential
              }
            }
          }
          static fromJSON(EE) {
            var mE, XE;
            if (null === EE || void 0 === EE ? void 0 : EE.multiFactorSession) {
              if (null === (mE = EE.multiFactorSession) || void 0 === mE ? void 0 : mE.pendingCredential) return Iu._fromMfaPendingCredential(EE.multiFactorSession.pendingCredential);
              if (null === (XE = EE.multiFactorSession) || void 0 === XE ? void 0 : XE.idToken) return Iu._fromIdtoken(EE.multiFactorSession.idToken)
            }
            return null
          }
        }
        class cu {
          constructor(EE, mE, XE) {
            this.session = EE, this.hints = mE, this.signInResolver = XE
          }
          static _fromError(EE, mE) {
            const XE = Rm(EE),
              uE = mE.customData._serverResponse,
              OE = (uE.mfaInfo || []).map((EE => zX._fromServerResponse(XE, EE)));
            jE(uE.mfaPendingCredential, XE, "internal-error");
            const pE = Iu._fromMfaPendingCredential(uE.mfaPendingCredential);
            return new cu(pE, OE, (async EE => {
              const OE = await EE._process(XE, pE);
              delete uE.mfaInfo, delete uE.mfaPendingCredential;
              const lE = Object.assign(Object.assign({}, uE), {
                idToken: OE.idToken,
                refreshToken: OE.refreshToken
              });
              switch (mE.operationType) {
                case "signIn":
                  const EE = await IX._fromIdTokenResponse(XE, mE.operationType, lE);
                  return await XE._updateCurrentUser(EE.user), EE;
                case "reauthenticate":
                  return jE(mE.user, XE, "internal-error"), IX._forOperation(mE.user, mE.operationType, lE);
                default:
                  TE(XE, "internal-error")
              }
            }))
          }
          async resolveSignIn(EE) {
            const mE = EE;
            return this.signInResolver(mE)
          }
        }

        function Lu(EE, mE) {
          var XE;
          const OE = (0, uE.L)(EE),
            pE = mE;
          return jE(mE.customData.operationType, OE, "argument-error"), jE(null === (XE = pE.customData._serverResponse) || void 0 === XE ? void 0 : XE.mfaPendingCredential, OE, "argument-error"), cu._fromError(OE, pE)
        }
        class Mu {
          constructor(EE) {
            this.user = EE, this.enrolledFactors = [], EE._onReload((mE => {
              mE.mfaInfo && (this.enrolledFactors = mE.mfaInfo.map((mE => zX._fromServerResponse(EE.auth, mE))))
            }))
          }
          static _fromUser(EE) {
            return new Mu(EE)
          }
          async getSession() {
            return Iu._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(EE, mE) {
            const XE = EE,
              uE = await this.getSession(),
              OE = await ZE(this.user, XE._process(this.user.auth, uE, mE));
            return await this.user._updateTokensIfNecessary(OE), this.user.reload()
          }
          async unenroll(EE) {
            const mE = "string" === typeof EE ? EE : EE.uid,
              XE = await this.user.getIdToken();
            try {
              const EE = await ZE(this.user, (uE = this.user.auth, OE = {
                idToken: XE,
                mfaEnrollmentId: mE
              }, xE(uE, "POST", "/v2/accounts/mfaEnrollment:withdraw", WE(uE, OE))));
              this.enrolledFactors = this.enrolledFactors.filter((EE => {
                let {
                  uid: XE
                } = EE;
                return XE !== mE
              })), await this.user._updateTokensIfNecessary(EE), await this.user.reload()
            } catch (pE) {
              throw pE
            }
            var uE, OE
          }
        }
        const eu = new WeakMap;

        function Au(EE) {
          const mE = (0, uE.L)(EE);
          return eu.has(mE) || eu.set(mE, Mu._fromUser(mE)), eu.get(mE)
        }
        const Pu = "__sak";
        class ou {
          constructor(EE, mE) {
            this.storageRetriever = EE, this.type = mE
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(Pu, "1"), this.storage.removeItem(Pu), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (EE) {
              return Promise.resolve(!1)
            }
          }
          _set(EE, mE) {
            return this.storage.setItem(EE, JSON.stringify(mE)), Promise.resolve()
          }
          _get(EE) {
            const mE = this.storage.getItem(EE);
            return Promise.resolve(mE ? JSON.parse(mE) : null)
          }
          _remove(EE) {
            return this.storage.removeItem(EE), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class Ju extends ou {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (EE, mE) => this.onStorageEvent(EE, mE), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const EE = (0, uE.N)();
              return cm(EE) || om(EE)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (EE) {
                return !1
              }
            }(), this.fallbackToPolling = Jm(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(EE) {
            for (const mE of Object.keys(this.listeners)) {
              const XE = this.storage.getItem(mE),
                uE = this.localCache[mE];
              XE !== uE && EE(mE, uE, XE)
            }
          }
          onStorageEvent(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!EE.key) return void this.forAllChangedKeys(((EE, mE, XE) => {
              this.notifyListeners(EE, XE)
            }));
            const XE = EE.key;
            if (mE ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const uE = this.storage.getItem(XE);
              if (EE.newValue !== uE) null !== EE.newValue ? this.storage.setItem(XE, EE.newValue) : this.storage.removeItem(XE);
              else if (this.localCache[XE] === EE.newValue && !mE) return
            }
            const OE = () => {
                const EE = this.storage.getItem(XE);
                (mE || this.localCache[XE] !== EE) && this.notifyListeners(XE, EE)
              },
              pE = this.storage.getItem(XE);
            (0, uE.W)() && 10 === document.documentMode && pE !== EE.newValue && EE.newValue !== EE.oldValue ? setTimeout(OE, 10) : OE()
          }
          notifyListeners(EE, mE) {
            this.localCache[EE] = mE;
            const XE = this.listeners[EE];
            if (XE)
              for (const uE of Array.from(XE)) uE(mE ? JSON.parse(mE) : mE)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((EE, mE, XE) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: EE,
                  oldValue: mE,
                  newValue: XE
                }), !0)
              }))
            }), 1e3)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          attachListener() {
            window.addEventListener("storage", this.boundEventHandler)
          }
          detachListener() {
            window.removeEventListener("storage", this.boundEventHandler)
          }
          _addListener(EE, mE) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[EE] || (this.listeners[EE] = new Set, this.localCache[EE] = this.storage.getItem(EE)), this.listeners[EE].add(mE)
          }
          _removeListener(EE, mE) {
            this.listeners[EE] && (this.listeners[EE].delete(mE), 0 === this.listeners[EE].size && delete this.listeners[EE]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(EE, mE) {
            await super._set(EE, mE), this.localCache[EE] = JSON.stringify(mE)
          }
          async _get(EE) {
            const mE = await super._get(EE);
            return this.localCache[EE] = JSON.stringify(mE), mE
          }
          async _remove(EE) {
            await super._remove(EE), delete this.localCache[EE]
          }
        }
        Ju.type = "LOCAL";
        const Tu = Ju;
        class yu extends ou {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(EE, mE) {}
          _removeListener(EE, mE) {}
        }
        yu.type = "SESSION";
        const bu = yu;
        class Hu {
          constructor(EE) {
            this.eventTarget = EE, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(EE) {
            const mE = this.receivers.find((mE => mE.isListeningto(EE)));
            if (mE) return mE;
            const XE = new Hu(EE);
            return this.receivers.push(XE), XE
          }
          isListeningto(EE) {
            return this.eventTarget === EE
          }
          async handleEvent(EE) {
            const mE = EE,
              {
                eventId: XE,
                eventType: uE,
                data: OE
              } = mE.data,
              pE = this.handlersMap[uE];
            if (!(null === pE || void 0 === pE ? void 0 : pE.size)) return;
            mE.ports[0].postMessage({
              status: "ack",
              eventId: XE,
              eventType: uE
            });
            const lE = Array.from(pE).map((async EE => EE(mE.origin, OE))),
              UE = await
            function(EE) {
              return Promise.all(EE.map((async EE => {
                try {
                  return {
                    fulfilled: !0,
                    value: await EE
                  }
                } catch (mE) {
                  return {
                    fulfilled: !1,
                    reason: mE
                  }
                }
              })))
            }(lE);
            mE.ports[0].postMessage({
              status: "done",
              eventId: XE,
              eventType: uE,
              response: UE
            })
          }
          _subscribe(EE, mE) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[EE] || (this.handlersMap[EE] = new Set), this.handlersMap[EE].add(mE)
          }
          _unsubscribe(EE, mE) {
            this.handlersMap[EE] && mE && this.handlersMap[EE].delete(mE), mE && 0 !== this.handlersMap[EE].size || delete this.handlersMap[EE], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function hu() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            XE = "";
          for (let uE = 0; uE < mE; uE++) XE += Math.floor(10 * Math.random());
          return EE + XE
        }
        Hu.receivers = [];
        class ju {
          constructor(EE) {
            this.target = EE, this.handlers = new Set
          }
          removeMessageHandler(EE) {
            EE.messageChannel && (EE.messageChannel.port1.removeEventListener("message", EE.Uc), EE.messageChannel.port1.close()), this.handlers.delete(EE)
          }
          async _send(EE, mE) {
            let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const uE = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!uE) throw new Error("connection_unavailable");
            let OE, pE;
            return new Promise(((lE, UE) => {
              const DE = hu("", 20);
              uE.port1.start();
              const qE = setTimeout((() => {
                UE(new Error("unsupported_event"))
              }), XE);
              pE = {
                messageChannel: uE,
                Uc(EE) {
                  const mE = EE;
                  if (mE.data.eventId === DE) switch (mE.data.status) {
                    case "ack":
                      clearTimeout(qE), OE = setTimeout((() => {
                        UE(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(OE), lE(mE.data.response);
                      break;
                    default:
                      clearTimeout(qE), clearTimeout(OE), UE(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(pE), uE.port1.addEventListener("message", pE.Uc), this.target.postMessage({
                eventType: EE,
                eventId: DE,
                data: mE
              }, [uE.port2])
            })).finally((() => {
              pE && this.removeMessageHandler(pE)
            }))
          }
        }

        function zu() {
          return window
        }

        function Qu() {
          return "undefined" !== typeof zu().WorkerGlobalScope && "function" === typeof zu().importScripts
        }
        const Su = "firebaseLocalStorageDb",
          iu = "firebaseLocalStorage",
          su = "fbase_key";
        class Ru {
          constructor(EE) {
            this.request = EE
          }
          toPromise() {
            return new Promise(((EE, mE) => {
              this.request.addEventListener("success", (() => {
                EE(this.request.result)
              })), this.request.addEventListener("error", (() => {
                mE(this.request.error)
              }))
            }))
          }
        }

        function Bu(EE, mE) {
          return EE.transaction([iu], mE ? "readwrite" : "readonly").objectStore(iu)
        }

        function fu() {
          const EE = indexedDB.open(Su, 1);
          return new Promise(((mE, XE) => {
            EE.addEventListener("error", (() => {
              XE(EE.error)
            })), EE.addEventListener("upgradeneeded", (() => {
              const mE = EE.result;
              try {
                mE.createObjectStore(iu, {
                  keyPath: su
                })
              } catch (uE) {
                XE(uE)
              }
            })), EE.addEventListener("success", (async () => {
              const XE = EE.result;
              XE.objectStoreNames.contains(iu) ? mE(XE) : (XE.close(), await
                function() {
                  const EE = indexedDB.deleteDatabase(Su);
                  return new Ru(EE).toPromise()
                }(), mE(await fu()))
            }))
          }))
        }
        async function Ku(EE, mE, XE) {
          const uE = Bu(EE, !0).put({
            [su]: mE,
            value: XE
          });
          return new Ru(uE).toPromise()
        }

        function gu(EE, mE) {
          const XE = Bu(EE, !0).delete(mE);
          return new Ru(XE).toPromise()
        }
        class Wu {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await fu()), this.db
          }
          async _withRetries(EE) {
            let mE = 0;
            for (;;) try {
              const mE = await this._openDb();
              return await EE(mE)
            } catch (XE) {
              if (mE++ > 3) throw XE;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return Qu() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Hu._getInstance(Qu() ? self : null), this.receiver._subscribe("keyChanged", (async (EE, mE) => ({
              keyProcessed: (await this._poll()).includes(mE.key)
            }))), this.receiver._subscribe("ping", (async (EE, mE) => ["keyChanged"]))
          }
          async initializeSender() {
            var EE, mE;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (EE) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new ju(this.activeServiceWorker);
            const XE = await this.sender._send("ping", {}, 800);
            XE && (null === (EE = XE[0]) || void 0 === EE ? void 0 : EE.fulfilled) && (null === (mE = XE[0]) || void 0 === mE ? void 0 : mE.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(EE) {
            if (this.sender && this.activeServiceWorker && function() {
                var EE;
                return (null === (EE = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === EE ? void 0 : EE.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: EE
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (mE) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const EE = await fu();
              return await Ku(EE, Pu, "1"), await gu(EE, Pu), !0
            } catch (EE) {}
            return !1
          }
          async _withPendingWrite(EE) {
            this.pendingWrites++;
            try {
              await EE()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(EE, mE) {
            return this._withPendingWrite((async () => (await this._withRetries((XE => Ku(XE, EE, mE))), this.localCache[EE] = mE, this.notifyServiceWorker(EE))))
          }
          async _get(EE) {
            const mE = await this._withRetries((mE => async function(EE, mE) {
              const XE = Bu(EE, !1).get(mE),
                uE = await new Ru(XE).toPromise();
              return void 0 === uE ? null : uE.value
            }(mE, EE)));
            return this.localCache[EE] = mE, mE
          }
          async _remove(EE) {
            return this._withPendingWrite((async () => (await this._withRetries((mE => gu(mE, EE))), delete this.localCache[EE], this.notifyServiceWorker(EE))))
          }
          async _poll() {
            const EE = await this._withRetries((EE => {
              const mE = Bu(EE, !1).getAll();
              return new Ru(mE).toPromise()
            }));
            if (!EE) return [];
            if (0 !== this.pendingWrites) return [];
            const mE = [],
              XE = new Set;
            for (const {
                fbase_key: uE,
                value: OE
              }
              of EE) XE.add(uE), JSON.stringify(this.localCache[uE]) !== JSON.stringify(OE) && (this.notifyListeners(uE, OE), mE.push(uE));
            for (const uE of Object.keys(this.localCache)) this.localCache[uE] && !XE.has(uE) && (this.notifyListeners(uE, null), mE.push(uE));
            return mE
          }
          notifyListeners(EE, mE) {
            this.localCache[EE] = mE;
            const XE = this.listeners[EE];
            if (XE)
              for (const uE of Array.from(XE)) uE(mE)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(EE, mE) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[EE] || (this.listeners[EE] = new Set, this._get(EE)), this.listeners[EE].add(mE)
          }
          _removeListener(EE, mE) {
            this.listeners[EE] && (this.listeners[EE].delete(mE), 0 === this.listeners[EE].size && delete this.listeners[EE]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Wu.type = "LOCAL";
        const xu = Wu;
        const Nu = 1e12;
        class Fu {
          constructor(EE) {
            this.auth = EE, this.counter = Nu, this._widgets = new Map
          }
          render(EE, mE) {
            const XE = this.counter;
            return this._widgets.set(XE, new wu(EE, this.auth.name, mE || {})), this.counter++, XE
          }
          reset(EE) {
            var mE;
            const XE = EE || Nu;
            null === (mE = this._widgets.get(XE)) || void 0 === mE || mE.delete(), this._widgets.delete(XE)
          }
          getResponse(EE) {
            var mE;
            const XE = EE || Nu;
            return (null === (mE = this._widgets.get(XE)) || void 0 === mE ? void 0 : mE.getResponse()) || ""
          }
          async execute(EE) {
            var mE;
            const XE = EE || Nu;
            return null === (mE = this._widgets.get(XE)) || void 0 === mE || mE.execute(), ""
          }
        }
        class wu {
          constructor(EE, mE, XE) {
            this.params = XE, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const uE = "string" === typeof EE ? document.getElementById(EE) : EE;
            jE(uE, "argument-error", {
              appName: mE
            }), this.container = uE, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(EE) {
                const mE = [],
                  XE = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let uE = 0; uE < EE; uE++) mE.push(XE.charAt(Math.floor(Math.random() * XE.length)));
                return mE.join("")
              }(50);
              const {
                callback: EE,
                "expired-callback": mE
              } = this.params;
              if (EE) try {
                EE(this.responseToken)
              } catch (XE) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, mE) try {
                  mE()
                } catch (XE) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Gu = zm("rcb"),
          vu = new RE(3e4, 6e4);
        class nu {
          constructor() {
            var EE;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (EE = zu().grecaptcha) || void 0 === EE ? void 0 : EE.render)
          }
          load(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return jE(function(EE) {
              return EE.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(EE)
            }(mE), EE, "argument-error"), this.shouldResolveImmediately(mE) && bm(zu().grecaptcha) ? Promise.resolve(zu().grecaptcha) : new Promise(((XE, OE) => {
              const pE = zu().setTimeout((() => {
                OE(yE(EE, "network-request-failed"))
              }), vu.get());
              zu()[Gu] = () => {
                zu().clearTimeout(pE), delete zu()[Gu];
                const uE = zu().grecaptcha;
                if (!uE || !bm(uE)) return void OE(yE(EE, "internal-error"));
                const lE = uE.render;
                uE.render = (EE, mE) => {
                  const XE = lE(EE, mE);
                  return this.counter++, XE
                }, this.hostLanguage = mE, XE(uE)
              };
              jm(`https://www.google.com/recaptcha/api.js??${(0,uE.kb)({onload:Gu,render:"explicit",hl:mE})}`).catch((() => {
                clearTimeout(pE), OE(yE(EE, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(EE) {
            var mE;
            return !!(null === (mE = zu().grecaptcha) || void 0 === mE ? void 0 : mE.render) && (EE === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class Vu {
          async load(EE) {
            return new Fu(EE)
          }
          clearedOneInstance() {}
        }
        const Yu = "recaptcha",
          ku = {
            theme: "light",
            type: "image"
          };
        class ru {
          constructor(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, ku),
              XE = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = mE, this.type = Yu, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = Rm(XE), this.isInvisible = "invisible" === this.parameters.size, jE("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const uE = "string" === typeof EE ? document.getElementById(EE) : EE;
            jE(uE, this.auth, "argument-error"), this.container = uE, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Vu : new nu, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const EE = await this.render(),
              mE = this.getAssertedRecaptcha(),
              XE = mE.getResponse(EE);
            return XE || new Promise((XE => {
              const uE = EE => {
                EE && (this.tokenChangeListeners.delete(uE), XE(EE))
              };
              this.tokenChangeListeners.add(uE), this.isInvisible && mE.execute(EE)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (EE) {
              return Promise.reject(EE)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((EE => {
              throw this.renderPromise = null, EE
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((EE => {
              this.container.removeChild(EE)
            }))
          }
          validateStartingState() {
            jE(!this.parameters.sitekey, this.auth, "argument-error"), jE(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), jE("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(EE) {
            return mE => {
              if (this.tokenChangeListeners.forEach((EE => EE(mE))), "function" === typeof EE) EE(mE);
              else if ("string" === typeof EE) {
                const XE = zu()[EE];
                "function" === typeof XE && XE(mE)
              }
            }
          }
          assertNotDestroyed() {
            jE(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let EE = this.container;
              if (!this.isInvisible) {
                const mE = document.createElement("div");
                EE.appendChild(mE), EE = mE
              }
              this.widgetId = this.getAssertedRecaptcha().render(EE, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            jE(iE() && !Qu(), this.auth, "internal-error"), await
            function() {
              let EE = null;
              return new Promise((mE => {
                "complete" !== document.readyState ? (EE = () => mE(), window.addEventListener("load", EE)) : mE()
              })).catch((mE => {
                throw EE && window.removeEventListener("load", EE), mE
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const EE = await async function(EE) {
              return (await xE(EE, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            jE(EE, this.auth, "internal-error"), this.parameters.sitekey = EE
          }
          getAssertedRecaptcha() {
            return jE(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class Zu {
          constructor(EE, mE) {
            this.verificationId = EE, this.onConfirmation = mE
          }
          confirm(EE) {
            const mE = dm._fromVerification(this.verificationId, EE);
            return this.onConfirmation(mE)
          }
        }
        async function du(EE, mE, XE) {
          const OE = Rm(EE),
            pE = await EO(OE, mE, (0, uE.L)(XE));
          return new Zu(pE, (EE => bX(OE, EE)))
        }
        async function au(EE, mE, XE) {
          const OE = (0, uE.L)(EE);
          await JX(!1, OE, "phone");
          const pE = await EO(OE.auth, mE, (0, uE.L)(XE));
          return new Zu(pE, (EE => HX(OE, EE)))
        }
        async function tu(EE, mE, XE) {
          const OE = (0, uE.L)(EE),
            pE = await EO(OE.auth, mE, (0, uE.L)(XE));
          return new Zu(pE, (EE => hX(OE, EE)))
        }
        async function EO(EE, mE, XE) {
          var uE;
          const OE = await XE.verify();
          try {
            let pE;
            if (jE("string" === typeof OE, EE, "argument-error"), jE(XE.type === Yu, EE, "argument-error"), pE = "string" === typeof mE ? {
                phoneNumber: mE
              } : mE, "session" in pE) {
              const mE = pE.session;
              if ("phoneNumber" in pE) {
                jE("enroll" === mE.type, EE, "internal-error");
                const XE = await
                function(EE, mE) {
                  return xE(EE, "POST", "/v2/accounts/mfaEnrollment:start", WE(EE, mE))
                }(EE, {
                  idToken: mE.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: pE.phoneNumber,
                    recaptchaToken: OE
                  }
                });
                return XE.phoneSessionInfo.sessionInfo
              } {
                jE("signin" === mE.type, EE, "internal-error");
                const XE = (null === (uE = pE.multiFactorHint) || void 0 === uE ? void 0 : uE.uid) || pE.multiFactorUid;
                jE(XE, EE, "missing-multi-factor-info");
                const lE = await
                function(EE, mE) {
                  return xE(EE, "POST", "/v2/accounts/mfaSignIn:start", WE(EE, mE))
                }(EE, {
                  mfaPendingCredential: mE.credential,
                  mfaEnrollmentId: XE,
                  phoneSignInInfo: {
                    recaptchaToken: OE
                  }
                });
                return lE.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: mE
              } = await async function(EE, mE) {
                return xE(EE, "POST", "/v1/accounts:sendVerificationCode", WE(EE, mE))
              }(EE, {
                phoneNumber: pE.phoneNumber,
                recaptchaToken: OE
              });
              return mE
            }
          } finally {
            XE._reset()
          }
        }
        async function mO(EE, mE) {
          await oX((0, uE.L)(EE), mE)
        }
        class XO {
          constructor(EE) {
            this.providerId = XO.PROVIDER_ID, this.auth = Rm(EE)
          }
          verifyPhoneNumber(EE, mE) {
            return EO(this.auth, EE, (0, uE.L)(mE))
          }
          static credential(EE, mE) {
            return dm._fromVerification(EE, mE)
          }
          static credentialFromResult(EE) {
            const mE = EE;
            return XO.credentialFromTaggedObject(mE)
          }
          static credentialFromError(EE) {
            return XO.credentialFromTaggedObject(EE.customData || {})
          }
          static credentialFromTaggedObject(EE) {
            let {
              _tokenResponse: mE
            } = EE;
            if (!mE) return null;
            const {
              phoneNumber: XE,
              temporaryProof: uE
            } = mE;
            return XE && uE ? dm._fromTokenResponse(XE, uE) : null
          }
        }

        function uO(EE, mE) {
          return mE ? pm(mE) : (jE(EE._popupRedirectResolver, EE, "argument-error"), EE._popupRedirectResolver)
        }
        XO.PROVIDER_ID = "phone", XO.PHONE_SIGN_IN_METHOD = "phone";
        class OO extends xm {
          constructor(EE) {
            super("custom", "custom"), this.params = EE
          }
          _getIdTokenResponse(EE) {
            return km(EE, this._buildIdpRequest())
          }
          _linkToIdToken(EE, mE) {
            return km(EE, this._buildIdpRequest(mE))
          }
          _getReauthenticationResolver(EE) {
            return km(EE, this._buildIdpRequest())
          }
          _buildIdpRequest(EE) {
            const mE = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return EE && (mE.idToken = EE), mE
          }
        }

        function pO(EE) {
          return yX(EE.auth, new OO(EE), EE.bypassAuthState)
        }

        function lO(EE) {
          const {
            auth: mE,
            user: XE
          } = EE;
          return jE(XE, mE, "internal-error"), TX(XE, new OO(EE), EE.bypassAuthState)
        }
        async function UO(EE) {
          const {
            auth: mE,
            user: XE
          } = EE;
          return jE(XE, mE, "internal-error"), oX(XE, new OO(EE), EE.bypassAuthState)
        }
        class DO {
          constructor(EE, mE, XE, uE) {
            let OE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = EE, this.resolver = XE, this.user = uE, this.bypassAuthState = OE, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(mE) ? mE : [mE]
          }
          execute() {
            return new Promise((async (EE, mE) => {
              this.pendingPromise = {
                resolve: EE,
                reject: mE
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (XE) {
                this.reject(XE)
              }
            }))
          }
          async onAuthEvent(EE) {
            const {
              urlResponse: mE,
              sessionId: XE,
              postBody: uE,
              tenantId: OE,
              error: pE,
              type: lE
            } = EE;
            if (pE) return void this.reject(pE);
            const UE = {
              auth: this.auth,
              requestUri: mE,
              sessionId: XE,
              tenantId: OE || void 0,
              postBody: uE || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(lE)(UE))
            } catch (DE) {
              this.reject(DE)
            }
          }
          onError(EE) {
            this.reject(EE)
          }
          getIdpTask(EE) {
            switch (EE) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return pO;
              case "linkViaPopup":
              case "linkViaRedirect":
                return UO;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return lO;
              default:
                TE(this.auth, "internal-error")
            }
          }
          resolve(EE) {
            QE(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(EE), this.unregisterAndCleanUp()
          }
          reject(EE) {
            QE(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(EE), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const qO = new RE(2e3, 1e4);
        async function CO(EE, mE, XE) {
          const uE = Rm(EE);
          HE(EE, mE, mX);
          const OE = uO(uE, XE);
          return new LO(uE, "signInViaPopup", mE, OE).executeNotNull()
        }
        async function IO(EE, mE, XE) {
          const OE = (0, uE.L)(EE);
          HE(OE.auth, mE, mX);
          const pE = uO(OE.auth, XE);
          return new LO(OE.auth, "reauthViaPopup", mE, pE, OE).executeNotNull()
        }
        async function cO(EE, mE, XE) {
          const OE = (0, uE.L)(EE);
          HE(OE.auth, mE, mX);
          const pE = uO(OE.auth, XE);
          return new LO(OE.auth, "linkViaPopup", mE, pE, OE).executeNotNull()
        }
        class LO extends DO {
          constructor(EE, mE, XE, uE, OE) {
            super(EE, mE, uE, OE), this.provider = XE, this.authWindow = null, this.pollId = null, LO.currentPopupAction && LO.currentPopupAction.cancel(), LO.currentPopupAction = this
          }
          async executeNotNull() {
            const EE = await this.execute();
            return jE(EE, this.auth, "internal-error"), EE
          }
          async onExecution() {
            QE(1 === this.filter.length, "Popup operations only handle one event");
            const EE = hu();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], EE), this.authWindow.associatedEvent = EE, this.resolver._originValidation(this.auth).catch((EE => {
              this.reject(EE)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (EE => {
              EE || this.reject(yE(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var EE;
            return (null === (EE = this.authWindow) || void 0 === EE ? void 0 : EE.associatedEvent) || null
          }
          cancel() {
            this.reject(yE(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, LO.currentPopupAction = null
          }
          pollUserCancellation() {
            const EE = () => {
              var mE, XE;
              (null === (XE = null === (mE = this.authWindow) || void 0 === mE ? void 0 : mE.window) || void 0 === XE ? void 0 : XE.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(yE(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(EE, qO.get())
            };
            EE()
          }
        }
        LO.currentPopupAction = null;
        const MO = "pendingRedirect",
          eO = new Map;
        class AO extends DO {
          constructor(EE, mE) {
            super(EE, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], mE, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let EE = eO.get(this.auth._key());
            if (!EE) {
              try {
                const mE = await async function(EE, mE) {
                  const XE = TO(mE),
                    uE = JO(EE);
                  if (!await uE._isAvailable()) return !1;
                  const OE = "true" === await uE._get(XE);
                  return await uE._remove(XE), OE
                }(this.resolver, this.auth) ? await super.execute() : null;
                EE = () => Promise.resolve(mE)
              } catch (mE) {
                EE = () => Promise.reject(mE)
              }
              eO.set(this.auth._key(), EE)
            }
            return this.bypassAuthState || eO.set(this.auth._key(), (() => Promise.resolve(null))), EE()
          }
          async onAuthEvent(EE) {
            if ("signInViaRedirect" === EE.type) return super.onAuthEvent(EE);
            if ("unknown" !== EE.type) {
              if (EE.eventId) {
                const mE = await this.auth._redirectUserForId(EE.eventId);
                if (mE) return this.user = mE, super.onAuthEvent(EE);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function PO(EE, mE) {
          return JO(EE)._set(TO(mE), "true")
        }

        function oO(EE, mE) {
          eO.set(EE._key(), mE)
        }

        function JO(EE) {
          return pm(EE._redirectPersistence)
        }

        function TO(EE) {
          return Dm(MO, EE.config.apiKey, EE.name)
        }

        function yO(EE, mE, XE) {
          return async function(EE, mE, XE) {
            const uE = Rm(EE);
            HE(EE, mE, mX), await uE._initializationPromise;
            const OE = uO(uE, XE);
            return await PO(OE, uE), OE._openRedirect(uE, mE, "signInViaRedirect")
          }(EE, mE, XE)
        }

        function bO(EE, mE, XE) {
          return async function(EE, mE, XE) {
            const OE = (0, uE.L)(EE);
            HE(OE.auth, mE, mX), await OE.auth._initializationPromise;
            const pE = uO(OE.auth, XE);
            await PO(pE, OE.auth);
            const lE = await zO(OE);
            return pE._openRedirect(OE.auth, mE, "reauthViaRedirect", lE)
          }(EE, mE, XE)
        }

        function HO(EE, mE, XE) {
          return async function(EE, mE, XE) {
            const OE = (0, uE.L)(EE);
            HE(OE.auth, mE, mX), await OE.auth._initializationPromise;
            const pE = uO(OE.auth, XE);
            await JX(!1, OE, mE.providerId), await PO(pE, OE.auth);
            const lE = await zO(OE);
            return pE._openRedirect(OE.auth, mE, "linkViaRedirect", lE)
          }(EE, mE, XE)
        }
        async function hO(EE, mE) {
          return await Rm(EE)._initializationPromise, jO(EE, mE, !1)
        }
        async function jO(EE, mE) {
          let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const uE = Rm(EE),
            OE = uO(uE, mE),
            pE = new AO(uE, OE, XE),
            lE = await pE.execute();
          return lE && !XE && (delete lE.user._redirectEventId, await uE._persistUserIfCurrent(lE.user), await uE._setRedirectUser(null, mE)), lE
        }
        async function zO(EE) {
          const mE = hu(`${EE.uid}:::`);
          return EE._redirectEventId = mE, await EE.auth._setRedirectUser(EE), await EE.auth._persistUserIfCurrent(EE), mE
        }
        class QO {
          constructor(EE) {
            this.auth = EE, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(EE) {
            this.consumers.add(EE), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, EE) && (this.sendToConsumer(this.queuedRedirectEvent, EE), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(EE) {
            this.consumers.delete(EE)
          }
          onEvent(EE) {
            if (this.hasEventBeenHandled(EE)) return !1;
            let mE = !1;
            return this.consumers.forEach((XE => {
              this.isEventForConsumer(EE, XE) && (mE = !0, this.sendToConsumer(EE, XE), this.saveEventToCache(EE))
            })), this.hasHandledPotentialRedirect || ! function(EE) {
              switch (EE.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return iO(EE);
                default:
                  return !1
              }
            }(EE) || (this.hasHandledPotentialRedirect = !0, mE || (this.queuedRedirectEvent = EE, mE = !0)), mE
          }
          sendToConsumer(EE, mE) {
            var XE;
            if (EE.error && !iO(EE)) {
              const uE = (null === (XE = EE.error.code) || void 0 === XE ? void 0 : XE.split("auth/")[1]) || "internal-error";
              mE.onError(yE(this.auth, uE))
            } else mE.onAuthEvent(EE)
          }
          isEventForConsumer(EE, mE) {
            const XE = null === mE.eventId || !!EE.eventId && EE.eventId === mE.eventId;
            return mE.filter.includes(EE.type) && XE
          }
          hasEventBeenHandled(EE) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(SO(EE))
          }
          saveEventToCache(EE) {
            this.cachedEventUids.add(SO(EE)), this.lastProcessedEventTime = Date.now()
          }
        }

        function SO(EE) {
          return [EE.type, EE.eventId, EE.sessionId, EE.tenantId].filter((EE => EE)).join("-")
        }

        function iO(EE) {
          let {
            type: mE,
            error: XE
          } = EE;
          return "unknown" === mE && "auth/no-auth-event" === (null === XE || void 0 === XE ? void 0 : XE.code)
        }
        const sO = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          RO = /^https?/;
        async function BO(EE) {
          if (EE.config.emulator) return;
          const {
            authorizedDomains: mE
          } = await async function(EE) {
            return xE(EE, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(EE);
          for (const uE of mE) try {
            if (fO(uE)) return
          } catch (XE) {}
          TE(EE, "unauthorized-domain")
        }

        function fO(EE) {
          const mE = SE(),
            {
              protocol: XE,
              hostname: uE
            } = new URL(mE);
          if (EE.startsWith("chrome-extension://")) {
            const OE = new URL(EE);
            return "" === OE.hostname && "" === uE ? "chrome-extension:" === XE && EE.replace("chrome-extension://", "") === mE.replace("chrome-extension://", "") : "chrome-extension:" === XE && OE.hostname === uE
          }
          if (!RO.test(XE)) return !1;
          if (sO.test(EE)) return uE === EE;
          const OE = EE.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + OE + "|" + OE + ")$", "i").test(uE)
        }
        const KO = new RE(3e4, 6e4);

        function gO() {
          const EE = zu().___jsl;
          if (null === EE || void 0 === EE ? void 0 : EE.H)
            for (const mE of Object.keys(EE.H))
              if (EE.H[mE].r = EE.H[mE].r || [], EE.H[mE].L = EE.H[mE].L || [], EE.H[mE].r = [...EE.H[mE].L], EE.CP)
                for (let XE = 0; XE < EE.CP.length; XE++) EE.CP[XE] = null
        }
        let WO = null;

        function xO(EE) {
          return WO = WO || function(EE) {
            return new Promise(((mE, XE) => {
              var uE, OE, pE;

              function lE() {
                gO(), gapi.load("gapi.iframes", {
                  callback: () => {
                    mE(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    gO(), XE(yE(EE, "network-request-failed"))
                  },
                  timeout: KO.get()
                })
              }
              if (null === (OE = null === (uE = zu().gapi) || void 0 === uE ? void 0 : uE.iframes) || void 0 === OE ? void 0 : OE.Iframe) mE(gapi.iframes.getContext());
              else {
                if (!(null === (pE = zu().gapi) || void 0 === pE ? void 0 : pE.load)) {
                  const mE = zm("iframefcb");
                  return zu()[mE] = () => {
                    gapi.load ? lE() : XE(yE(EE, "network-request-failed"))
                  }, jm(`https://apis.google.com/js/api.js?onload=${mE}`).catch((EE => XE(EE)))
                }
                lE()
              }
            })).catch((EE => {
              throw WO = null, EE
            }))
          }(EE), WO
        }
        const NO = new RE(5e3, 15e3),
          FO = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          wO = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function GO(EE) {
          const mE = EE.config;
          jE(mE.authDomain, EE, "auth-domain-config-required");
          const XE = mE.emulator ? BE(mE, "emulator/auth/iframe") : `https://${EE.config.authDomain}/__/auth/iframe`,
            pE = {
              apiKey: mE.apiKey,
              appName: EE.name,
              v: OE.d
            },
            lE = wO.get(EE.config.apiHost);
          lE && (pE.eid = lE);
          const UE = EE._getFrameworks();
          return UE.length && (pE.fw = UE.join(",")), `${XE}?${(0,uE.kb)(pE).slice(1)}`
        }
        const vO = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class nO {
          constructor(EE) {
            this.window = EE, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (EE) {}
          }
        }

        function VO(EE, mE, XE) {
          let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            pE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const lE = Math.max((window.screen.availHeight - pE) / 2, 0).toString(),
            UE = Math.max((window.screen.availWidth - OE) / 2, 0).toString();
          let DE = "";
          const qE = Object.assign(Object.assign({}, vO), {
              width: OE.toString(),
              height: pE.toString(),
              top: lE,
              left: UE
            }),
            CE = (0, uE.N)().toLowerCase();
          XE && (DE = Lm(CE) ? "_blank" : XE), Im(CE) && (mE = mE || "http://localhost", qE.scrollbars = "yes");
          const IE = Object.entries(qE).reduce(((EE, mE) => {
            let [XE, uE] = mE;
            return `${EE}${XE}=${uE},`
          }), "");
          if (function() {
              var EE;
              return om(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, uE.N)()) && !!(null === (EE = window.navigator) || void 0 === EE ? void 0 : EE.standalone)
            }(CE) && "_self" !== DE) return function(EE, mE) {
            const XE = document.createElement("a");
            XE.href = EE, XE.target = mE;
            const uE = document.createEvent("MouseEvent");
            uE.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), XE.dispatchEvent(uE)
          }(mE || "", DE), new nO(null);
          const cE = window.open(mE || "", DE, IE);
          jE(cE, EE, "popup-blocked");
          try {
            cE.focus()
          } catch (LE) {}
          return new nO(cE)
        }
        const YO = "__/auth/handler",
          kO = "emulator/auth/handler",
          rO = encodeURIComponent("fac");
        async function ZO(EE, mE, XE, pE, lE, UE) {
            jE(EE.config.authDomain, EE, "auth-domain-config-required"), jE(EE.config.apiKey, EE, "invalid-api-key");
            const DE = {
              apiKey: EE.config.apiKey,
              appName: EE.name,
              authType: XE,
              redirectUrl: pE,
              v: OE.d,
              eventId: lE
            };
            if (mE instanceof mX) {
              mE.setDefaultLanguage(EE.languageCode), DE.providerId = mE.providerId || "", (0, uE.T)(mE.getCustomParameters()) || (DE.customParameters = JSON.stringify(mE.getCustomParameters()));
              for (const [EE, mE] of Object.entries(UE || {})) DE[EE] = mE
            }
            if (mE instanceof XX) {
              const EE = mE.getScopes().filter((EE => "" !== EE));
              EE.length > 0 && (DE.scopes = EE.join(","))
            }
            EE.tenantId && (DE.tid = EE.tenantId);
            const qE = DE;
            for (const uE of Object.keys(qE)) void 0 === qE[uE] && delete qE[uE];
            const CE = await EE._getAppCheckToken(),
              IE = CE ? `#${rO}=${encodeURIComponent(CE)}` : "";
            return `${function(EE){let{config:mE}=EE;if(!mE.emulator)return`
            https: //${mE.authDomain}/${YO}`;return BE(mE,kO)}(EE)}?${(0,uE.kb)(qE).slice(1)}${IE}`}const dO="webStorageSupport";const aO=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=bu,this._completeRedirectFn=jO,this._overrideRedirectResult=oO}async _openPopup(EE,mE,XE,uE){var OE;QE(null===(OE=this.eventManagers[EE._key()])||void 0===OE?void 0:OE.manager,"_initialize() not called before _openPopup()");return VO(EE,await ZO(EE,mE,XE,SE(),uE),hu())}async _openRedirect(EE,mE,XE,uE){await this._originValidation(EE);return function(EE){zu().location.href=EE}(await ZO(EE,mE,XE,SE(),uE)),new Promise((()=>{}))}_initialize(EE){const mE=EE._key();if(this.eventManagers[mE]){const{manager:EE,promise:XE}=this.eventManagers[mE];return EE?Promise.resolve(EE):(QE(XE,"If manager is not set, promise should be"),XE)}const XE=this.initAndGetManager(EE);return this.eventManagers[mE]={promise:XE},XE.catch((()=>{delete this.eventManagers[mE]})),XE}async initAndGetManager(EE){const mE=await async function(EE){const mE=await xO(EE),XE=zu().gapi;return jE(XE,EE,"internal-error"),mE.open({where:document.body,url:GO(EE),messageHandlersFilter:XE.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:FO,dontclear:!0},(mE=>new Promise((async(XE,uE)=>{await mE.restyle({setHideOnLeave:!1});const OE=yE(EE,"network-request-failed"),pE=zu().setTimeout((()=>{uE(OE)}),NO.get());function lE(){zu().clearTimeout(pE),XE(mE)}mE.ping(lE).then(lE,(()=>{uE(OE)}))}))))}(EE),XE=new QO(EE);return mE.register("authEvent",(mE=>{jE(null===mE||void 0===mE?void 0:mE.authEvent,EE,"invalid-auth-event");return{status:XE.onEvent(mE.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[EE._key()]={manager:XE},this.iframes[EE._key()]=mE,XE}_isIframeWebStorageSupported(EE,mE){this.iframes[EE._key()].send(dO,{type:dO},(XE=>{var uE;const OE=null===(uE=null===XE||void 0===XE?void 0:XE[0])||void 0===uE?void 0:uE[dO];void 0!==OE&&mE(!!OE),TE(EE,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(EE){const mE=EE._key();return this.originValidationPromises[mE]||(this.originValidationPromises[mE]=BO(EE)),this.originValidationPromises[mE]}get _shouldInitProactively(){return Jm()||cm()||om()}};class tO{constructor(EE){this.factorId=EE}_process(EE,mE,XE){switch(mE.type){case"enroll":return this._finalizeEnroll(EE,mE.credential,XE);case"signin":return this._finalizeSignIn(EE,mE.credential);default:return zE("unexpected MultiFactorSessionType")}}}class Ep extends tO{constructor(EE){super("phone"),this.credential=EE}static _fromCredential(EE){return new Ep(EE)}_finalizeEnroll(EE,mE,XE){return function(EE,mE){return xE(EE,"POST","/v2/accounts/mfaEnrollment:finalize",WE(EE,mE))}(EE,{idToken:mE,displayName:XE,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(EE,mE){return function(EE,mE){return xE(EE,"POST","/v2/accounts/mfaSignIn:finalize",WE(EE,mE))}(EE,{mfaPendingCredential:mE,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class mp{constructor(){}static assertion(EE){return Ep._fromCredential(EE)}}mp.FACTOR_ID="phone";class Xp{static assertionForEnrollment(EE,mE){return Op._fromSecret(EE,mE)}static assertionForSignIn(EE,mE){return Op._fromEnrollmentId(EE,mE)}static async generateSecret(EE){const mE=EE;jE("undefined"!==typeof mE.auth,"internal-error");const XE=await(uE=mE.auth,OE={idToken:mE.credential,totpEnrollmentInfo:{}},xE(uE,"POST","/v2/accounts/mfaEnrollment:start",WE(uE,OE)));var uE,OE;return pp._fromStartTotpMfaEnrollmentResponse(XE,mE.auth)}}Xp.FACTOR_ID="totp";class Op extends tO{constructor(EE,mE,XE){super("totp"),this.otp=EE,this.enrollmentId=mE,this.secret=XE}static _fromSecret(EE,mE){return new Op(mE,void 0,EE)}static _fromEnrollmentId(EE,mE){return new Op(mE,EE)}async _finalizeEnroll(EE,mE,XE){return jE("undefined"!==typeof this.secret,EE,"argument-error"),function(EE,mE){return xE(EE,"POST","/v2/accounts/mfaEnrollment:finalize",WE(EE,mE))}(EE,{idToken:mE,displayName:XE,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(EE,mE){jE(void 0!==this.enrollmentId&&void 0!==this.otp,EE,"argument-error");const XE={verificationCode:this.otp};return function(EE,mE){return xE(EE,"POST","/v2/accounts/mfaSignIn:finalize",WE(EE,mE))}(EE,{mfaPendingCredential:mE,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:XE})}}class pp{constructor(EE,mE,XE,uE,OE,pE,lE){this.sessionInfo=pE,this.auth=lE,this.secretKey=EE,this.hashingAlgorithm=mE,this.codeLength=XE,this.codeIntervalSeconds=uE,this.enrollmentCompletionDeadline=OE}static _fromStartTotpMfaEnrollmentResponse(EE,mE){return new pp(EE.totpSessionInfo.sharedSecretKey,EE.totpSessionInfo.hashingAlgorithm,EE.totpSessionInfo.verificationCodeLength,EE.totpSessionInfo.periodSec,new Date(EE.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),EE.totpSessionInfo.sessionInfo,mE)}_makeTotpVerificationInfo(EE){return{sessionInfo:this.sessionInfo,verificationCode:EE}}generateQrCodeUrl(EE,mE){var XE;let uE=!1;return(lp(EE)||lp(mE))&&(uE=!0),uE&&(lp(EE)&&(EE=(null===(XE=this.auth.currentUser)||void 0===XE?void 0:XE.email)||"unknownuser"),lp(mE)&&(mE=this.auth.name)),`otpauth://totp/${mE}:${EE}?secret=${this.secretKey}&issuer=${mE}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function lp(EE){return"undefined"===typeof EE||0===(null===EE||void 0===EE?void 0:EE.length)}var Up="@firebase/auth",Dp="0.23.2";class qp{constructor(EE){this.auth=EE,this.internalListeners=new Map}getUid(){var EE;return this.assertAuthConfigured(),(null===(EE=this.auth.currentUser)||void 0===EE?void 0:EE.uid)||null}async getToken(EE){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(EE)}}addAuthTokenListener(EE){if(this.assertAuthConfigured(),this.internalListeners.has(EE))return;const mE=this.auth.onIdTokenChanged((mE=>{EE((null===mE||void 0===mE?void 0:mE.stsTokenManager.accessToken)||null)}));this.internalListeners.set(EE,mE),this.updateProactiveRefresh()}removeAuthTokenListener(EE){this.assertAuthConfigured();const mE=this.internalListeners.get(EE);mE&&(this.internalListeners.delete(EE),mE(),this.updateProactiveRefresh())}assertAuthConfigured(){jE(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const Cp=(0,uE.J)("authIdTokenMaxAge")||300;let Ip=null;const cp=EE=>async mE=>{const XE=mE&&await mE.getIdTokenResult(),uE=XE&&((new Date).getTime()-Date.parse(XE.issuedAtTime))/1e3;if(uE&&uE>Cp)return;const OE=null===XE||void 0===XE?void 0:XE.token;Ip!==OE&&(Ip=OE,await fetch(EE,{method:OE?"POST":"DELETE",headers:OE?{Authorization:`Bearer ${OE}`}:{}}))};function Lp(){let EE=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,OE.K)();const mE=(0,OE.w)(EE,"auth");if(mE.isInitialized())return mE.getImmediate();const XE=fm(EE,{popupRedirectResolver:aO,persistence:[xu,Tu,bu]}),pE=(0,uE.J)("authTokenSyncURL");if(pE){const EE=cp(pE);pu(XE,EE,(()=>EE(XE.currentUser))),Ou(XE,(mE=>EE(mE)))}const lE=(0,uE.H)("auth");return lE&&Km(XE,`http://${lE}`),XE}var Mp;Mp="Browser",(0,OE.y)(new UE.e("auth",((EE,mE)=>{let{options:XE}=mE;const uE=EE.getProvider("app").getImmediate(),OE=EE.getProvider("heartbeat"),pE=EE.getProvider("app-check-internal"),{apiKey:lE,authDomain:UE}=uE.options;jE(lE&&!lE.includes(":"),"invalid-api-key",{appName:uE.name});const DE={apiKey:lE,authDomain:UE,clientPlatform:Mp,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Tm(Mp)},qE=new sm(uE,OE,pE,DE);return function(EE,mE){const XE=(null===mE||void 0===mE?void 0:mE.persistence)||[],uE=(Array.isArray(XE)?XE:[XE]).map(pm);(null===mE||void 0===mE?void 0:mE.errorMap)&&EE._updateErrorMap(mE.errorMap),EE._initializeWithPersistence(uE,null===mE||void 0===mE?void 0:mE.popupRedirectResolver)}(qE,XE),qE}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((EE,mE,XE)=>{EE.getProvider("auth-internal").initialize()}))),(0,OE.y)(new UE.e("auth-internal",(EE=>(EE=>new qp(EE))(Rm(EE.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,OE.S)(Up,Dp,function(EE){switch(EE){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(Mp)),(0,OE.S)(Up,Dp,"esm2017")}};Object.freeze(modules);for(const EE in modules)Object.freeze(modules[EE]);