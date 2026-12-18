# indian-ifsc-validator

Lightweight JavaScript & PHP validator for 11-character Indian RBI IFSC (Indian Financial System Code) codes.

## 📐 IFSC Format Rules
An RBI-issued IFSC code is strictly **11 alphanumeric characters** matching `^[A-Z]{4}0[A-Z0-9]{6}$`:
1. **First 4 characters:** Bank code (uppercase letters, e.g. `SBIN`, `HDFC`, `ICIC`)
2. **5th character:** Always `0` (reserved for future use)
3. **Last 6 characters:** Branch code (letters or digits, e.g. `000001`)

## 📦 JavaScript Usage (`ifsc-validator.js`)

```js
import { isValidIFSC, parseIFSC } from './ifsc-validator.js';

isValidIFSC('SBIN0000001'); // true
parseIFSC('hdfc0000240');
// { valid: true, normalized: 'HDFC0000240', bankCode: 'HDFC', branchCode: '000240' }
```

## 🐘 PHP Quick Snippet

```php
function isValidIfsc(string $code): bool {
    return (bool) preg_match('/^[A-Z]{4}0[A-Z0-9]{6}$/', strtoupper(trim($code)));
}
```

## 🏦 Full Branch Lookup (176,000+ RBI Branches)
Syntax validation only confirms the IFSC format — to verify whether an IFSC belongs to an active branch and look up its MICR, SWIFT, address, and contact details, use **[IFSC Code Dekho — RBI Bank Directory](https://ifsccodedekho.in/)**.

## 📄 License
MIT License — see [LICENSE](./LICENSE).
