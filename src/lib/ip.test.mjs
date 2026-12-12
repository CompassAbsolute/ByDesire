// Run: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { ipAllowed } from './ip.js';

test('allows only listed addresses and ranges', () => {
  const list = '203.0.113.7, 198.51.100.0/24, 2001:db8:1:2::/64';
  for (const ip of ['203.0.113.7', '::ffff:203.0.113.7', '198.51.100.200', '2001:db8:1:2:aaaa::1']) {
    assert.equal(ipAllowed(ip, list), true, ip);
  }
  for (const ip of ['203.0.113.8', '198.51.101.1', '2001:db8:1:3::1', '', null, 'nonsense', '203.0.113.7, 1.1.1.1']) {
    assert.equal(ipAllowed(ip, list), false, String(ip));
  }
});

test('fails closed on an empty or invalid list', () => {
  for (const list of [undefined, '', ' , ', 'nonsense', '0.0.0.0/0', '203.0.113.7/', '203.0.113.7/x', '203.0.113.7/33']) {
    assert.equal(ipAllowed('203.0.113.7', list), false, String(list));
  }
});
