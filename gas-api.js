/* ==========================================================================
   BOBO MART — Google Apps Script Web App API Client
   部署 GAS Web App 後，請將下方 API_URL 替換為你的實際 /exec 網址
   ========================================================================== */
const API_URL = "https://script.google.com/macros/s/AKfycbwHI5OPdESj4ZoGNPPEvWkqczPeje3kzBG_YBBYbuYgYi3qyx9tA4oDU_5cKBci8d7Z_Q/exec";

(function () {
  "use strict";

  const DEVICE_KEY = "bobo_mart_dev_id_v1";

  function readCookie(name) {
    try {
      const m = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
      return m ? decodeURIComponent(m[1]) : "";
    } catch (e) {
      return "";
    }
  }

  function writeCookie(name, val, days) {
    try {
      const exp = new Date(Date.now() + days * 86400000).toUTCString();
      document.cookie = name + "=" + encodeURIComponent(val) + "; expires=" + exp + "; path=/; SameSite=Lax";
    } catch (e) {}
  }

  function getDeviceId() {
    let id = "";
    try { id = localStorage.getItem(DEVICE_KEY) || ""; } catch (e) {}
    if (!id) id = readCookie(DEVICE_KEY);
    if (!id || id.length < 8) {
      const fp = [
        screen.width + "x" + screen.height,
        Intl.DateTimeFormat().resolvedOptions().timeZone || "",
        navigator.language || ""
      ].join("|");
      let hash = 0;
      for (let i = 0; i < fp.length; i++) {
        hash = ((hash << 5) - hash) + fp.charCodeAt(i);
        hash |= 0;
      }
      const rand = Math.random().toString(36).slice(2, 10).toUpperCase();
      id = "DEV-" + Math.abs(hash).toString(36).toUpperCase() + "-" + rand;
    }
    try { localStorage.setItem(DEVICE_KEY, id); } catch (e) {}
    writeCookie(DEVICE_KEY, id, 180);
    return id;
  }

  function isConfigured() {
    return Boolean(
      API_URL &&
      API_URL.startsWith("https://script.google.com/") &&
      !API_URL.includes("YOUR_SCRIPT_ID")
    );
  }

  async function postGas(payload) {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(payload),
      redirect: "follow"
    });

    if (!response.ok) {
      throw new Error("GAS HTTP " + response.status);
    }
    return response.json();
  }

  async function getGasState(accountId) {
    const sep = API_URL.indexOf("?") === -1 ? "?" : "&";
    let url = API_URL + sep + "action=state&deviceId=" + encodeURIComponent(getDeviceId());
    if (accountId) {
      url += "&accountId=" + encodeURIComponent(String(accountId).trim());
    }
    const response = await fetch(url, {
      method: "GET",
      redirect: "follow"
    });
    if (!response.ok) {
      throw new Error("GAS HTTP " + response.status);
    }
    return response.json();
  }

  window.BoboGasAPI = {
    getApiUrl: function () {
      return API_URL;
    },
    getDeviceId: getDeviceId,
    isConfigured: isConfigured,
    fetchState: getGasState,
    verifyCode: function (code) {
      return postGas({
        action: "verify",
        code: String(code || "").trim().toUpperCase(),
        deviceId: getDeviceId()
      });
    },
    drawNumber: function (opts) {
      const o = opts || {};
      return postGas({
        action: "draw",
        accountId: String(o.accountId || "").trim(),
        nickname: String(o.nickname || "").trim(),
        code: String(o.code || "").trim().toUpperCase(),
        deviceId: getDeviceId()
      });
    },
    adminFetchData: function (adminUser, adminPass) {
      return postGas({
        action: "admin_data",
        adminUser: String(adminUser || ""),
        adminPass: String(adminPass || ""),
        deviceId: getDeviceId()
      });
    },
    adminFridayDraw: function (adminUser, adminPass) {
      return postGas({
        action: "admin_friday_draw",
        adminUser: String(adminUser || ""),
        adminPass: String(adminPass || ""),
        deviceId: getDeviceId()
      });
    },
    adminDeleteDraw: function (adminUser, adminPass, number) {
      return postGas({
        action: "admin_delete_draw",
        adminUser: String(adminUser || ""),
        adminPass: String(adminPass || ""),
        number: Number(number),
        deviceId: getDeviceId()
      });
    },
    adminResetDraws: function (adminUser, adminPass) {
      return postGas({
        action: "admin_reset_draws",
        adminUser: String(adminUser || ""),
        adminPass: String(adminPass || ""),
        deviceId: getDeviceId()
      });
    },
    adminResetCodes: function (adminUser, adminPass) {
      return postGas({
        action: "admin_reset_codes",
        adminUser: String(adminUser || ""),
        adminPass: String(adminPass || ""),
        deviceId: getDeviceId()
      });
    },
    adminResetAll: function (adminUser, adminPass) {
      return postGas({
        action: "admin_reset_all",
        adminUser: String(adminUser || ""),
        adminPass: String(adminPass || ""),
        deviceId: getDeviceId()
      });
    },
    adminUpdatePrices: function (adminUser, adminPass, prices) {
      return postGas({
        action: "admin_update_prices",
        adminUser: String(adminUser || ""),
        adminPass: String(adminPass || ""),
        prices: prices || {},
        deviceId: getDeviceId()
      });
    },
    adminUpdateDescriptions: function (adminUser, adminPass, descriptions) {
      return postGas({
        action: "admin_update_descriptions",
        adminUser: String(adminUser || ""),
        adminPass: String(adminPass || ""),
        descriptions: descriptions || {},
        deviceId: getDeviceId()
      });
    }
  };
})();
