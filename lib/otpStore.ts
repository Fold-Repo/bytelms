const otpMap: Map<string, { otp: string; expiresAt: number }> = new Map();

export function generateOtp(email: string, ttlSeconds = 300) {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = Date.now() + ttlSeconds * 1000;
  otpMap.set(email, { otp, expiresAt });
  return otp;
}

export function verifyOtp(email: string, code: string) {
  const entry = otpMap.get(email);
  if (!entry) return false;
  if (Date.now() > entry.expiresAt) {
    otpMap.delete(email);
    return false;
  }
  const ok = entry.otp === code;
  if (ok) otpMap.delete(email);
  return ok;
}

export function clearOtp(email: string) {
  otpMap.delete(email);
}

export function _debugList() {
  return Array.from(otpMap.entries());
}

export default otpMap;
