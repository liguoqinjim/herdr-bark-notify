import test from 'node:test';
import assert from 'node:assert/strict';
import { automaticDelivery } from '../src/activity.mjs';

test('recent Mac input selects local instead of Bark, not both', async () => {
  const config = { suppress_when_mac_active_seconds: 120, notify_when_mac_active: true };
  const reading = ns => async () => ({ stdout: `"HIDIdleTime" = ${ns}` });
  assert.equal(await automaticDelivery(config, 'darwin', reading(119999999999)), 'local');
  assert.equal(await automaticDelivery(config, 'darwin', reading(120000000000)), 'bark');
  assert.equal(await automaticDelivery(config, 'linux', reading(0)), 'bark');
  assert.equal(await automaticDelivery({ ...config, notify_when_mac_active: false }, 'darwin', reading(0)), 'skip');
});
