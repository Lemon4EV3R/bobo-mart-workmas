/**
 * BOBO MART — MERRY WORKMAS 兌換碼校驗與網頁用戶抽獎紀錄 GAS Web App
 *
 * 試算表結構需求：
 * 1. 工作表「Codes」：A 欄 code（兌換碼）、B 欄 used（FALSE / TRUE 或留空）
 * 2. 工作表「Results」：A 欄 time（時間）、B 欄 code（兌換碼）、C 欄 prize（抽中獎品）
 * 3. 工作表「UserDraws」：A 欄 time、B 欄 accountId、C 欄 nickname、D 欄 number、E 欄 drawType、F 欄 code、G 欄 deviceId
 * 4. 工作表「Prices」：A 欄 productId、B 欄 name、C 欄 price、D 欄 updatedAt
 */

const CODES_SHEET = "Codes";
const RESULTS_SHEET = "Results";
const USER_DRAWS_SHEET = "UserDraws";
const PRICES_SHEET = "Prices";
const ADMIN_USER = "67ADMIN67";
const ADMIN_PASS = "BOBOMART67";

const DEFAULT_PRICES = {
  "p-single": 25,
  "p-cream-single": 28,
  "p-soap-single": 32
};

function isUsedValue(val) {
  return val === true || String(val).trim().toUpperCase() === "TRUE";
}

function sanitizeSheetCell(val, maxLen) {
  let s = String(val == null ? "" : val).trim();
  if (maxLen && s.length > maxLen) s = s.substring(0, maxLen);
  if (/^[=+\-@\t\r]/.test(s)) {
    s = "'" + s;
  }
  return s;
}

function normalizeAccountKey(val) {
  return String(val || "").replace(/\s+/g, "").toUpperCase();
}

function isValidDisplayName(name) {
  const s = String(name || "").trim();
  if (s.length < 2 || s.length > 16) return false;
  if (/^\d+$/.test(s)) return false;
  if (/^(.)\1+$/.test(s)) return false;
  if (!/[A-Za-z\u4e00-\u9fff]/.test(s)) return false;
  return true;
}

function isAdminAuth(payload) {
  return (
    String(payload.adminUser || "") === ADMIN_USER &&
    String(payload.adminPass || "") === ADMIN_PASS
  );
}

function checkRateLimit(key, maxCount, windowSec) {
  const cache = CacheService.getScriptCache();
  const current = Number(cache.get(key) || 0);
  if (current >= maxCount) {
    return false;
  }
  cache.put(key, String(current + 1), windowSec);
  return true;
}

function getPricesData(ss) {
  const prices = {
    "p-single": DEFAULT_PRICES["p-single"],
    "p-cream-single": DEFAULT_PRICES["p-cream-single"],
    "p-soap-single": DEFAULT_PRICES["p-soap-single"]
  };
  const sheet = ss.getSheetByName(PRICES_SHEET);
  if (!sheet || sheet.getLastRow() < 2) return prices;
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 3).getValues();
  for (let i = 0; i < rows.length; i++) {
    const pid = String(rows[i][0] || "").trim();
    const val = Number(rows[i][2]);
    if (pid && !isNaN(val) && val > 0) {
      prices[pid] = val;
    }
  }
  return prices;
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function findCodeRow(codesSheet, targetCode) {
  const lastRow = codesSheet.getLastRow();
  if (lastRow < 2) return null;

  const values = codesSheet.getRange(2, 1, lastRow - 1, 2).getValues();
  for (let i = 0; i < values.length; i++) {
    const rowCode = String(values[i][0] || "").trim().toUpperCase();
    if (rowCode === targetCode) {
      return {
        rowIndex: i + 2,
        code: rowCode,
        used: isUsedValue(values[i][1])
      };
    }
  }
  return null;
}

function getUserDrawsData(userDrawsSheet) {
  const claimed = {};
  const users = {};
  const normUsers = {};
  const freeDevices = {};
  if (!userDrawsSheet) {
    return { claimed: claimed, users: users, normUsers: normUsers, freeDevices: freeDevices };
  }

  const lastRow = userDrawsSheet.getLastRow();
  if (lastRow < 2) {
    return { claimed: claimed, users: users, normUsers: normUsers, freeDevices: freeDevices };
  }

  const cols = Math.max(7, userDrawsSheet.getLastColumn());
  const rows = userDrawsSheet.getRange(2, 1, lastRow - 1, cols).getValues();
  for (let i = 0; i < rows.length; i++) {
    const accountId = String(rows[i][1] || "").trim();
    const nickname = String(rows[i][2] || "").trim();
    const num = Number(rows[i][3]);
    const drawType = String(rows[i][4] || "").trim().toUpperCase();
    const deviceId = String(rows[i][6] || "").trim();

    if (!accountId || !num || isNaN(num)) continue;

    claimed[String(num)] = accountId;

    if (!users[accountId]) {
      users[accountId] = {
        name: nickname || accountId,
        numbers: [],
        bonusUnlocked: false,
        freeUsed: false
      };
    } else if (nickname) {
      users[accountId].name = nickname;
    }

    users[accountId].numbers.push(num);
    const normKey = normalizeAccountKey(accountId);
    if (!normUsers[normKey]) {
      normUsers[normKey] = { freeUsed: false, bonusUnlocked: false };
    }

    if (drawType === "FREE") {
      users[accountId].freeUsed = true;
      normUsers[normKey].freeUsed = true;
      if (deviceId) {
        freeDevices[deviceId] = true;
      }
    } else if (drawType === "BONUS_CODE") {
      users[accountId].bonusUnlocked = true;
      normUsers[normKey].bonusUnlocked = true;
    }
  }

  return { claimed: claimed, users: users, normUsers: normUsers, freeDevices: freeDevices };
}

function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const userDrawsSheet = ss.getSheetByName(USER_DRAWS_SHEET);
  const stateData = getUserDrawsData(userDrawsSheet);

  // 隱私保護：匿名讀取僅回傳「已抽出」遮罩狀態，不洩漏其他同學姓名與班級
  const maskedClaimed = {};
  const nums = Object.keys(stateData.claimed);
  for (let i = 0; i < nums.length; i++) {
    maskedClaimed[nums[i]] = "已抽出";
  }

  const reqAcc = e && e.parameter && e.parameter.accountId ? String(e.parameter.accountId).trim() : "";
  const myUser = reqAcc && stateData.users[reqAcc] ? stateData.users[reqAcc] : null;
  if (myUser) {
    for (let i = 0; i < myUser.numbers.length; i++) {
      maskedClaimed[String(myUser.numbers[i])] = reqAcc;
    }
  }

  return jsonOut({
    ok: true,
    service: "BOBO MART GAS Lottery API",
    claimed: maskedClaimed,
    myUser: myUser,
    totalClaimed: nums.length,
    prices: getPricesData(ss)
  });
}

function verifyAdminWithLockout(payload) {
  const cache = CacheService.getScriptCache();
  const lockKey = "admin_fail_count";
  const fails = Number(cache.get(lockKey) || 0);
  if (fails >= 5) {
    return {
      ok: false,
      reason: "LOCKED_OUT",
      message: "管理員密碼錯誤次數過多，請 5 分鐘後再試！"
    };
  }
  if (!isAdminAuth(payload)) {
    cache.put(lockKey, String(fails + 1), 300);
    return {
      ok: false,
      reason: "UNAUTHORIZED",
      message: "管理員帳號或密碼錯誤！"
    };
  }
  cache.remove(lockKey);
  return null;
}

function doPost(e) {
  let payload = {};
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    payload = JSON.parse(raw);
  } catch (err) {
    return jsonOut({
      ok: false,
      reason: "INVALID_JSON",
      message: "請求格式錯誤，無法解析 JSON。"
    });
  }

  const action = String(payload.action || "").trim().toLowerCase();
  const code = String(payload.code || "").trim().toUpperCase();
  const deviceId = String(payload.deviceId || "").trim().substring(0, 64);

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const codesSheet = ss.getSheetByName(CODES_SHEET);
  const resultsSheet = ss.getSheetByName(RESULTS_SHEET);
  const userDrawsSheet = ss.getSheetByName(USER_DRAWS_SHEET);

  if (!codesSheet || !resultsSheet) {
    return jsonOut({
      ok: false,
      reason: "MISSING_SHEET",
      message: "找不到 Codes 或 Results 工作表，請確認試算表名稱。"
    });
  }

  // 第一步：校驗兌換碼是否存在且未使用（含防暴力猜碼頻率限制）
  if (action === "verify") {
    if (!code) {
      return jsonOut({
        ok: false,
        valid: false,
        reason: "EMPTY_CODE",
        message: "請輸入兌換碼。"
      });
    }
    const rlKey = "verify_rl_" + (deviceId || "anon");
    if (!checkRateLimit(rlKey, 10, 300)) {
      return jsonOut({
        ok: false,
        valid: false,
        reason: "RATE_LIMITED",
        message: "驗證嘗試次數過多，請 5 分鐘後再試！"
      });
    }

    const match = findCodeRow(codesSheet, code);
    if (!match) {
      return jsonOut({
        ok: false,
        valid: false,
        reason: "NOT_FOUND",
        message: "無效的兌換碼，請確認輸入是否正確。"
      });
    }
    if (match.used) {
      return jsonOut({
        ok: false,
        valid: false,
        reason: "ALREADY_USED",
        message: "此兌換碼已被使用過！"
      });
    }
    return jsonOut({
      ok: true,
      valid: true,
      code: match.code,
      message: "兌換碼驗證通過，可以開始抽獎！"
    });
  }

  // 第二步（舊版相容）：抽獎完成後核銷兌換碼並寫入 Results（使用 LockService 防止併發重複核銷）
  if (action === "submit") {
    if (!code) {
      return jsonOut({
        ok: false,
        reason: "EMPTY_CODE",
        message: "請輸入兌換碼。"
      });
    }

    const lock = LockService.getScriptLock();
    try {
      lock.waitLock(15000);
    } catch (lockErr) {
      return jsonOut({
        ok: false,
        reason: "LOCK_TIMEOUT",
        message: "系統忙碌中，請稍後再試。"
      });
    }

    try {
      const match = findCodeRow(codesSheet, code);
      if (!match) {
        return jsonOut({
          ok: false,
          reason: "NOT_FOUND",
          message: "無效的兌換碼，無法核銷。"
        });
      }
      if (match.used) {
        return jsonOut({
          ok: false,
          reason: "ALREADY_USED",
          message: "此兌換碼已被核銷過，無法重複提交。"
        });
      }

      const prize = sanitizeSheetCell(payload.prize || "未指定獎項", 100);
      const timestamp = Utilities.formatDate(new Date(), "Asia/Macau", "yyyy-MM-dd HH:mm:ss");

      codesSheet.getRange(match.rowIndex, 2).setValue(true);
      resultsSheet.appendRow([timestamp, match.code, prize]);
      SpreadsheetApp.flush();

      return jsonOut({
        ok: true,
        code: match.code,
        prize: prize,
        time: timestamp,
        message: "核銷成功，抽獎結果已寫入試算表！"
      });
    } finally {
      lock.releaseLock();
    }
  }

  // 網頁用戶 1–100 抽獎同步存取（防假帳號刷名額 + 裝置限抽 + 全域頻率限制 + LockService）
  if (action === "draw") {
    if (!userDrawsSheet) {
      return jsonOut({
        ok: false,
        reason: "MISSING_SHEET",
        message: "找不到 UserDraws 工作表，請確認試算表名稱。"
      });
    }

    const accountId = String(payload.accountId || "").trim().substring(0, 40);
    const nickname = (String(payload.nickname || "").trim() || accountId).substring(0, 40);
    if (!accountId) {
      return jsonOut({
        ok: false,
        reason: "EMPTY_ACCOUNT",
        message: "請先輸入班級與姓名再抽號！"
      });
    }

    // 姓名格式防灌水檢查（學生「班級-姓名」取出姓名段，老師「老師-姓名」取出姓名段）
    const namePart = accountId.indexOf("-") !== -1
      ? accountId.split("-").slice(1).join("-")
      : nickname.replace(/（(學生|老師)）$/g, "");
    if (!isValidDisplayName(namePart)) {
      return jsonOut({
        ok: false,
        reason: "INVALID_NAME",
        message: "請輸入真實有效的姓名（不可為純數字、單字或重複字元）！"
      });
    }

    if (!code) {
      if (!deviceId || deviceId.length < 8) {
        return jsonOut({
          ok: false,
          reason: "MISSING_DEVICE_ID",
          message: "裝置識別異常，請重新整理頁面後再試！"
        });
      }
      if (!checkRateLimit("global_free_draw_rl", 15, 60)) {
        return jsonOut({
          ok: false,
          reason: "RATE_LIMITED",
          message: "目前抽獎人數較多，請 1 分鐘後再試！"
        });
      }
    }

    const lock = LockService.getScriptLock();
    try {
      lock.waitLock(15000);
    } catch (lockErr) {
      return jsonOut({
        ok: false,
        reason: "LOCK_TIMEOUT",
        message: "系統忙碌中，請稍後再試。"
      });
    }

    try {
      const stateData = getUserDrawsData(userDrawsSheet);
      const avail = [];
      for (let i = 1; i <= 100; i++) {
        if (!stateData.claimed[String(i)]) {
          avail.push(i);
        }
      }
      if (!avail.length) {
        return jsonOut({
          ok: false,
          reason: "SOLD_OUT",
          message: "前 100 名額已全數抽完！"
        });
      }

      let drawType = "FREE";
      let codeMatch = null;

      if (code) {
        codeMatch = findCodeRow(codesSheet, code);
        if (!codeMatch) {
          return jsonOut({
            ok: false,
            reason: "NOT_FOUND",
            message: "無效的兌換碼，無法加碼抽獎。"
          });
        }
        if (codeMatch.used) {
          return jsonOut({
            ok: false,
            reason: "ALREADY_USED",
            message: "此兌換碼已被核銷過，無法重複使用。"
          });
        }
        drawType = "BONUS_CODE";
      } else {
        const normKey = normalizeAccountKey(accountId);
        const existingNorm = stateData.normUsers[normKey];
        if (existingNorm && existingNorm.freeUsed) {
          return jsonOut({
            ok: false,
            reason: "FREE_USED",
            message: "此帳號已完成免費抽號，輸入兌換碼可再加碼抽 1 次！"
          });
        }
        if (stateData.freeDevices[deviceId]) {
          return jsonOut({
            ok: false,
            reason: "DEVICE_LIMIT",
            message: "此裝置已完成免費抽獎！為防止重複佔用名額，每台裝置僅限免費抽 1 次（輸入現場消費核銷碼仍可加碼抽）。"
          });
        }
      }

      const drawnNumber = avail[Math.floor(Math.random() * avail.length)];
      const timestamp = Utilities.formatDate(new Date(), "Asia/Macau", "yyyy-MM-dd HH:mm:ss");
      const paddedNum = (drawnNumber < 10 ? "0" : "") + drawnNumber;

      if (codeMatch) {
        codesSheet.getRange(codeMatch.rowIndex, 2).setValue(true);
        resultsSheet.appendRow([
          timestamp,
          codeMatch.code,
          sanitizeSheetCell("幸運號碼 #" + paddedNum + "（" + accountId + "）", 100)
        ]);
      }

      userDrawsSheet.appendRow([
        timestamp,
        sanitizeSheetCell(accountId, 40),
        sanitizeSheetCell(nickname, 40),
        drawnNumber,
        drawType,
        codeMatch ? codeMatch.code : "",
        sanitizeSheetCell(deviceId, 64)
      ]);
      SpreadsheetApp.flush();

      return jsonOut({
        ok: true,
        number: drawnNumber,
        drawType: drawType,
        code: codeMatch ? codeMatch.code : "",
        time: timestamp,
        totalClaimed: Object.keys(stateData.claimed).length + 1,
        message: codeMatch
          ? ("恭喜抽中幸運號碼 #" + drawnNumber + "！兌換碼已核銷並同步寫入 Google 試算表")
          : ("恭喜抽中幸運號碼 #" + drawnNumber + "！已同步寫入 Google 試算表")
      });
    } finally {
      lock.releaseLock();
    }
  }

  // 管理員：查看試算表完整數據
  if (action === "admin_data") {
    const authErr = verifyAdminWithLockout(payload);
    if (authErr) return jsonOut(authErr);

    const codes = [];
    const codeLast = codesSheet.getLastRow();
    if (codeLast >= 2) {
      const cRows = codesSheet.getRange(2, 1, codeLast - 1, 2).getValues();
      for (let i = 0; i < cRows.length; i++) {
        const c = String(cRows[i][0] || "").trim().toUpperCase();
        if (!c) continue;
        codes.push({ code: c, used: isUsedValue(cRows[i][1]) });
      }
    }

    const userDraws = [];
    const uniqueAcc = {};
    if (userDrawsSheet && userDrawsSheet.getLastRow() >= 2) {
      const cols = Math.max(7, userDrawsSheet.getLastColumn());
      const uRows = userDrawsSheet.getRange(2, 1, userDrawsSheet.getLastRow() - 1, cols).getValues();
      for (let i = 0; i < uRows.length; i++) {
        const acc = String(uRows[i][1] || "").trim();
        const num = Number(uRows[i][3]);
        if (!acc || !num || isNaN(num)) continue;
        uniqueAcc[acc] = true;
        userDraws.push({
          time: String(uRows[i][0] || ""),
          accountId: acc,
          nickname: String(uRows[i][2] || ""),
          number: num,
          drawType: String(uRows[i][4] || ""),
          code: String(uRows[i][5] || ""),
          deviceId: String(uRows[i][6] || "")
        });
      }
    }

    const results = [];
    if (resultsSheet.getLastRow() >= 2) {
      const rRows = resultsSheet.getRange(2, 1, resultsSheet.getLastRow() - 1, 3).getValues();
      for (let i = 0; i < rRows.length; i++) {
        if (!rRows[i][0] && !rRows[i][1] && !rRows[i][2]) continue;
        results.push({
          time: String(rRows[i][0] || ""),
          code: String(rRows[i][1] || ""),
          prize: String(rRows[i][2] || "")
        });
      }
    }

    let usedCodesCount = 0;
    for (let i = 0; i < codes.length; i++) {
      if (codes[i].used) usedCodesCount++;
    }

    return jsonOut({
      ok: true,
      codes: codes,
      userDraws: userDraws,
      results: results,
      prices: getPricesData(ss),
      stats: {
        totalDraws: userDraws.length,
        uniqueAccounts: Object.keys(uniqueAcc).length,
        totalCodes: codes.length,
        usedCodes: usedCodesCount
      }
    });
  }

  // 管理員：單筆刪除假帳號抽獎紀錄並釋出號碼
  if (action === "admin_delete_draw") {
    const authErr = verifyAdminWithLockout(payload);
    if (authErr) return jsonOut(authErr);

    const targetNum = Number(payload.number);
    if (!targetNum || isNaN(targetNum)) {
      return jsonOut({ ok: false, reason: "INVALID_NUMBER", message: "請指定要踢除的號碼。" });
    }

    const lock = LockService.getScriptLock();
    try {
      lock.waitLock(15000);
    } catch (lockErr) {
      return jsonOut({ ok: false, reason: "LOCK_TIMEOUT", message: "系統忙碌中，請稍後再試。" });
    }

    try {
      if (!userDrawsSheet || userDrawsSheet.getLastRow() < 2) {
        return jsonOut({ ok: false, reason: "NOT_FOUND", message: "找不到該筆抽獎紀錄。" });
      }
      const lastRow = userDrawsSheet.getLastRow();
      const rows = userDrawsSheet.getRange(2, 1, lastRow - 1, 4).getValues();
      let deleted = 0;
      for (let i = rows.length - 1; i >= 0; i--) {
        if (Number(rows[i][3]) === targetNum) {
          userDrawsSheet.deleteRow(i + 2);
          deleted++;
        }
      }
      if (!deleted) {
        return jsonOut({ ok: false, reason: "NOT_FOUND", message: "找不到號碼 #" + targetNum + " 的紀錄。" });
      }
      SpreadsheetApp.flush();
      return jsonOut({
        ok: true,
        number: targetNum,
        message: "已移除假帳號紀錄並釋出號碼 #" + targetNum + "！"
      });
    } finally {
      lock.releaseLock();
    }
  }

  // 管理員：更新商品定價（寫入 Prices 工作表）
  if (action === "admin_update_prices") {
    const authErr = verifyAdminWithLockout(payload);
    if (authErr) return jsonOut(authErr);

    const incoming = payload.prices || {};
    const productMeta = [
      { id: "p-single", name: "手工潤唇膏盲盒" },
      { id: "p-cream-single", name: "手工雪花膏盲盒" },
      { id: "p-soap-single", name: "凍結的嘟嘟鹿皂中皂盲盒" }
    ];

    const cleaned = {};
    for (let i = 0; i < productMeta.length; i++) {
      const pid = productMeta[i].id;
      const num = Number(incoming[pid]);
      if (isNaN(num) || num <= 0) {
        return jsonOut({
          ok: false,
          reason: "INVALID_PRICE",
          message: "請輸入大於 0 的有效定價數字！"
        });
      }
      cleaned[pid] = Math.round(num * 100) / 100;
    }

    const lock = LockService.getScriptLock();
    try {
      lock.waitLock(15000);
    } catch (lockErr) {
      return jsonOut({
        ok: false,
        reason: "LOCK_TIMEOUT",
        message: "系統忙碌中，請稍後再試。"
      });
    }

    try {
      let pricesSheet = ss.getSheetByName(PRICES_SHEET);
      if (!pricesSheet) {
        pricesSheet = ss.insertSheet(PRICES_SHEET);
        pricesSheet.appendRow(["productId", "name", "price", "updatedAt"]);
      }

      const timestamp = Utilities.formatDate(new Date(), "Asia/Macau", "yyyy-MM-dd HH:mm:ss");
      const lastRow = pricesSheet.getLastRow();
      const existingRows = lastRow >= 2 ? pricesSheet.getRange(2, 1, lastRow - 1, 4).getValues() : [];

      for (let i = 0; i < productMeta.length; i++) {
        const meta = productMeta[i];
        let foundRow = -1;
        for (let r = 0; r < existingRows.length; r++) {
          if (String(existingRows[r][0] || "").trim() === meta.id) {
            foundRow = r + 2;
            break;
          }
        }
        if (foundRow !== -1) {
          pricesSheet.getRange(foundRow, 3, 1, 2).setValues([[cleaned[meta.id], timestamp]]);
        } else {
          pricesSheet.appendRow([meta.id, meta.name, cleaned[meta.id], timestamp]);
        }
      }

      SpreadsheetApp.flush();
      return jsonOut({
        ok: true,
        prices: cleaned,
        time: timestamp,
        message: "商品定價已更新並同步至 Google 試算表！"
      });
    } finally {
      lock.releaseLock();
    }
  }

  // 管理員：重置抽獎結果 / 兌換碼 / 全部重置
  if (action === "admin_reset_draws" || action === "admin_reset_codes" || action === "admin_reset_all") {
    const authErr = verifyAdminWithLockout(payload);
    if (authErr) return jsonOut(authErr);

    const lock = LockService.getScriptLock();
    try {
      lock.waitLock(15000);
    } catch (lockErr) {
      return jsonOut({
        ok: false,
        reason: "LOCK_TIMEOUT",
        message: "系統忙碌中，請稍後再試。"
      });
    }

    try {
      const resetDraws = action === "admin_reset_draws" || action === "admin_reset_all";
      const resetCodes = action === "admin_reset_codes" || action === "admin_reset_all";

      if (resetDraws) {
        if (userDrawsSheet && userDrawsSheet.getLastRow() >= 2) {
          const cols = Math.max(7, userDrawsSheet.getLastColumn());
          userDrawsSheet
            .getRange(2, 1, userDrawsSheet.getLastRow() - 1, cols)
            .clearContent();
        }
        if (resultsSheet.getLastRow() >= 2) {
          resultsSheet
            .getRange(2, 1, resultsSheet.getLastRow() - 1, Math.max(3, resultsSheet.getLastColumn()))
            .clearContent();
        }
      }

      if (resetCodes && codesSheet.getLastRow() >= 2) {
        const count = codesSheet.getLastRow() - 1;
        const falseCol = [];
        for (let i = 0; i < count; i++) falseCol.push([false]);
        codesSheet.getRange(2, 2, count, 1).setValues(falseCol);
      }

      SpreadsheetApp.flush();

      let msg = "已完成重置操作！";
      if (action === "admin_reset_draws") msg = "已重置所有抽獎與中獎紀錄！";
      else if (action === "admin_reset_codes") msg = "已重置所有兌換碼使用狀態為未使用！";
      else if (action === "admin_reset_all") msg = "已重置所有抽獎結果與兌換碼狀態！";

      return jsonOut({ ok: true, message: msg });
    } finally {
      lock.releaseLock();
    }
  }

  return jsonOut({
    ok: false,
    reason: "UNKNOWN_ACTION",
    message: "不支援的操作類型：" + action
  });
}
