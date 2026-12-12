import { BlockList, isIP } from 'node:net';

/** allowlist: comma-separated addresses or ranges, e.g. "203.0.113.7, 2001:db8:1:2::/64". Empty allows nobody. */
export function ipAllowed(ip, allowlist) {
  const address = (ip || '').trim().replace(/^::ffff:/i, '');
  const family = isIP(address);
  if (!family) return false;

  const list = new BlockList();
  for (const entry of (allowlist || '').split(',').map((s) => s.trim()).filter(Boolean)) {
    const [base, bits] = entry.split('/');
    const version = isIP(base);
    const max = version === 4 ? 32 : 128;
    const prefix = bits === undefined ? max : Number(bits);
    // Under /8 is a typo that would open the admin to much of the internet
    if (!version || !Number.isInteger(prefix) || prefix < 8 || prefix > max) {
      console.error(`ADMIN_ALLOWED_IPS: ignoring invalid entry "${entry}"`);
      continue;
    }
    list.addSubnet(base, prefix, `ipv${version}`);
  }
  return list.check(address, `ipv${family}`);
}
