const ENQUIRY_SHEET_NAME = "Enquiries";
const UPLOAD_FOLDER_NAME = "Aavora Website Enquiry Attachments";
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const RESPONSE_CHANNEL = "aavora-enquiry";
const ENQUIRY_HEADERS = [
  "Submitted At",
  "Full Name",
  "Company Name",
  "Business Email",
  "Country",
  "Buyer Type",
  "Furniture Category",
  "WhatsApp / Phone",
  "Estimated Order Quantity",
  "Budget Range",
  "Enquiry Details",
  "Reference File",
  "Contact Consent",
  "Request ID",
];
const BUYER_TYPES = [
  "Furniture Importer",
  "Furniture Wholesaler",
  "Furniture Retailer",
  "Interior Designer",
  "Architect",
  "Hotel / Hospitality Business",
  "Furniture Distributor",
  "Other",
];
const FURNITURE_CATEGORIES = [
  "Bedroom Furniture",
  "Dining Furniture",
  "Living Room Furniture",
  "Contemporary Furniture",
  "Hospitality Furniture",
  "Bespoke / Custom Furniture",
  "Multiple Categories",
];
const ALLOWED_FILE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "application/pdf",
];

function doGet() {
  return HtmlService.createHtmlOutput(
    "<!doctype html><meta charset=\"utf-8\"><p>Aavora Global enquiry endpoint.</p>",
  );
}

function doPost(event) {
  const params = event && event.parameter ? event.parameter : {};
  const requestId = String(params.requestId || "");
  let uploadedFile = null;

  try {
    if (!/^[a-f0-9-]{16,80}$/i.test(requestId)) {
      throw new Error("Missing or invalid request ID.");
    }
    if (String(params.website || "").trim()) {
      throw new Error("Invalid enquiry.");
    }

    const enquiry = validateEnquiry_(params);
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(10000)) {
      return responsePage_(requestId, false, "The enquiry service is busy. Please try again.");
    }

    try {
      const sheet = getEnquirySheet_();
      if (requestAlreadySaved_(sheet, requestId)) {
        return responsePage_(requestId, true, "Your enquiry has already been received.");
      }

      uploadedFile = saveReferenceFile_(params);
      const values = [
        new Date(),
        sheetSafeValue_(enquiry.fullName),
        sheetSafeValue_(enquiry.companyName),
        sheetSafeValue_(enquiry.email),
        sheetSafeValue_(enquiry.country),
        sheetSafeValue_(enquiry.buyerType),
        sheetSafeValue_(enquiry.category),
        sheetSafeValue_(enquiry.phone),
        sheetSafeValue_(enquiry.quantity),
        sheetSafeValue_(enquiry.budget),
        sheetSafeValue_(enquiry.details),
        uploadedFile ? sheetSafeValue_(uploadedFile.getUrl()) : "",
        true,
        requestId,
      ];

      sheet.appendRow(values);
      return responsePage_(requestId, true, "Your enquiry was saved.");
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    if (uploadedFile) {
      try {
        uploadedFile.setTrashed(true);
      } catch (cleanupError) {
        console.error("Unable to remove an orphaned enquiry attachment.", cleanupError);
      }
    }
    console.error("Aavora enquiry submission failed.", error);
    return responsePage_(requestId, false, "We couldn't save your enquiry. Please try again later.");
  }
}

function validateEnquiry_(params) {
  const enquiry = {
    fullName: requiredText_(params.fullName, "Full name", 160),
    companyName: requiredText_(params.companyName, "Company name", 200),
    email: requiredText_(params.email, "Business email", 254),
    country: requiredText_(params.country, "Country", 100),
    buyerType: requiredText_(params.buyerType, "Buyer type", 100),
    category: requiredText_(params.category, "Furniture category", 100),
    phone: optionalText_(params.phone, 80),
    quantity: optionalText_(params.quantity, 100),
    budget: optionalText_(params.budget, 150),
    details: requiredText_(params.details, "Enquiry details", 5000),
  };

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
    throw new Error("Invalid business email.");
  }
  if (BUYER_TYPES.indexOf(enquiry.buyerType) === -1) {
    throw new Error("Invalid buyer type.");
  }
  if (FURNITURE_CATEGORIES.indexOf(enquiry.category) === -1) {
    throw new Error("Invalid furniture category.");
  }
  if (params.consent !== "on" && params.consent !== "true") {
    throw new Error("Contact consent is required.");
  }

  return enquiry;
}

function requiredText_(value, label, maxLength) {
  const text = String(value || "").trim();
  if (!text || text.length > maxLength) {
    throw new Error("Invalid " + label + ".");
  }
  return text;
}

function optionalText_(value, maxLength) {
  const text = String(value || "").trim();
  if (text.length > maxLength) {
    throw new Error("An optional field is too long.");
  }
  return text;
}

function getEnquirySheet_() {
  const spreadsheetId = PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID");
  if (!spreadsheetId) {
    throw new Error("Set the SPREADSHEET_ID script property before deployment.");
  }

  const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  let sheet = spreadsheet.getSheetByName(ENQUIRY_SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(ENQUIRY_SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, ENQUIRY_HEADERS.length).setValues([ENQUIRY_HEADERS]);
    sheet.setFrozenRows(1);
    return sheet;
  }

  const currentHeaders = sheet
    .getRange(1, 1, 1, ENQUIRY_HEADERS.length)
    .getDisplayValues()[0];
  if (ENQUIRY_HEADERS.some((header, index) => currentHeaders[index] !== header)) {
    throw new Error("The Enquiries tab has unexpected headers.");
  }
  return sheet;
}

function requestAlreadySaved_(sheet, requestId) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return false;

  return Boolean(
    sheet
      .getRange(2, ENQUIRY_HEADERS.length, lastRow - 1, 1)
      .createTextFinder(requestId)
      .matchEntireCell(true)
      .findNext(),
  );
}

function saveReferenceFile_(params) {
  const base64 = String(params.fileBase64 || "");
  const fileName = String(params.fileName || "").trim();
  const mimeType = String(params.fileMimeType || "").toLowerCase();
  if (!base64 && !fileName && !mimeType) return null;
  if (!base64 || !fileName || ALLOWED_FILE_TYPES.indexOf(mimeType) === -1) {
    throw new Error("The reference file is incomplete or has an unsupported type.");
  }
  if (base64.length > Math.ceil(MAX_FILE_BYTES * 4 / 3) + 8) {
    throw new Error("The reference file is larger than 5 MB.");
  }

  const bytes = Utilities.base64Decode(base64);
  if (bytes.length > MAX_FILE_BYTES) {
    throw new Error("The reference file is larger than 5 MB.");
  }

  const safeName = fileName
    .replace(/[^\w .()-]/g, "_")
    .replace(/^\.+/, "")
    .slice(0, 120) || "reference";
  const blob = Utilities.newBlob(bytes, mimeType, safeName);
  return getUploadFolder_().createFile(blob);
}

function getUploadFolder_() {
  const properties = PropertiesService.getScriptProperties();
  const folderId = properties.getProperty("UPLOAD_FOLDER_ID");
  if (folderId) return DriveApp.getFolderById(folderId);

  const folder = DriveApp.createFolder(UPLOAD_FOLDER_NAME);
  properties.setProperty("UPLOAD_FOLDER_ID", folder.getId());
  return folder;
}

function sheetSafeValue_(value) {
  const text = String(value || "");
  return /^[\s]*[=+\-@]/.test(text) ? "'" + text : text;
}

function responsePage_(requestId, success, message) {
  const safeRequestId = /^[a-f0-9-]{16,80}$/i.test(requestId) ? requestId : "";
  const payload = JSON.stringify({
    channel: RESPONSE_CHANNEL,
    requestId: safeRequestId,
    success: success,
    message: message,
  });
  const html =
    "<!doctype html><meta charset=\"utf-8\"><script>" +
    "window.top.postMessage(" + payload + ", \"*\");" +
    "</script><p>Enquiry " + (success ? "received." : "not saved.") + "</p>";

  return HtmlService.createHtmlOutput(html)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
