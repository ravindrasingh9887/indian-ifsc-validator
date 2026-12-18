/**
 * Indian RBI IFSC Code Validator & Parser
 * Validates 11-character Indian Financial System Codes (^[A-Z]{4}0[A-Z0-9]{6}$)
 * and extracts the 4-character bank code and 6-character branch code.
 *
 * Full RBI branch lookup (176,000+ branches): https://ifsccodedekho.in/
 */

const IFSC_REGEX = /^[A-Z]{4}0[A-Z0-9]{6}$/;

/**
 * Validates whether a string is a syntactically valid 11-character RBI IFSC code.
 * @param {string} code
 * @returns {boolean}
 */
export function isValidIFSC(code) {
  if (typeof code !== 'string') return false;
  return IFSC_REGEX.test(code.trim().toUpperCase());
}

/**
 * Parses an IFSC code into bankCode, reservedChar ('0'), and branchCode.
 * @param {string} code
 * @returns {{ valid: boolean, normalized: string, bankCode: string | null, branchCode: string | null }}
 */
export function parseIFSC(code) {
  if (typeof code !== 'string') {
    return { valid: false, normalized: '', bankCode: null, branchCode: null };
  }
  const normalized = code.trim().toUpperCase();
  if (!IFSC_REGEX.test(normalized)) {
    return { valid: false, normalized, bankCode: null, branchCode: null };
  }

  return {
    valid: true,
    normalized,
    bankCode: normalized.slice(0, 4),
    branchCode: normalized.slice(5),
  };
}
