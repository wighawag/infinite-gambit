import {describe, it, expect} from 'vitest';
import {get, writable} from 'svelte/store';
import {
	ARMY_STATUS,
	chooseArmy,
	createArmies,
	isLive,
	lastDeploymentOutcome,
	pendingRefund,
	type ArmyStatus,
} from '#lib/chess/armies.js';

/**
 * WHICH ARMY THIS CLIENT PLAYS. The identity is a SELECTION over what the
 * registry says the account owns, and before the account's first deployment it
 * is the army that deployment will create, so one identity carries the
 * submission across the army's own creation.
 */

const OWNER = '0x1111111111111111111111111111111111111111' as const;
const army = (nonce: number) => (BigInt(nonce) << 160n) | BigInt(OWNER);
const entry = (nonce: number, status: ArmyStatus) => ({
	id: army(nonce),
	status,
});

describe('choosing the army to play', () => {
	it('plays the next army when the account has none', () => {
		expect(chooseArmy([], army(1))).toBe(army(1));
	});

	it('plays the most recent army that is deploying or on the board', () => {
		expect(
			chooseArmy(
				[entry(1, ARMY_STATUS.Deployed), entry(2, ARMY_STATUS.Deploying)],
				army(3),
			),
		).toBe(army(2));
		expect(
			chooseArmy(
				[entry(1, ARMY_STATUS.Deployed), entry(2, ARMY_STATUS.Failed)],
				army(3),
			),
		).toBe(army(1));
	});

	it('deploys again once every army failed or was never revealed', () => {
		expect(
			chooseArmy(
				[entry(1, ARMY_STATUS.Failed), entry(2, ARMY_STATUS.Unrevealed)],
				army(3),
			),
		).toBe(army(3));
		expect(isLive({status: ARMY_STATUS.Failed})).toBe(false);
		expect(isLive({status: ARMY_STATUS.Deployed})).toBe(true);
	});

	it('deploys again once its army froze: a frozen army never acts again', () => {
		expect(isLive({status: ARMY_STATUS.Frozen})).toBe(false);
		expect(chooseArmy([entry(1, ARMY_STATUS.Frozen)], army(2))).toBe(army(2));
		expect(lastDeploymentOutcome([entry(1, ARMY_STATUS.Frozen)])?.status).toBe(
			ARMY_STATUS.Frozen,
		);
	});
});

describe('what became of the last deployment', () => {
	const withStake = (nonce: number, status: ArmyStatus, stake: bigint) => ({
		...entry(nonce, status),
		stake,
	});

	it('names the most recent army when it failed, was cancelled or missed', () => {
		for (const status of [
			ARMY_STATUS.Failed,
			ARMY_STATUS.Cancelled,
			ARMY_STATUS.Unrevealed,
			ARMY_STATUS.Captured,
		]) {
			expect(
				lastDeploymentOutcome([
					entry(1, ARMY_STATUS.Deployed),
					entry(2, status),
				])?.id,
			).toBe(army(2));
		}
		expect(lastDeploymentOutcome([entry(1, ARMY_STATUS.Deploying)])).toBe(
			undefined,
		);
		expect(lastDeploymentOutcome([])).toBe(undefined);
		expect(isLive({status: ARMY_STATUS.Cancelled})).toBe(false);
		// A captured army plays on only as its captor's pieces: not this
		// account's to play any more.
		expect(isLive({status: ARMY_STATUS.Captured})).toBe(false);
	});

	it('counts a failed deployment the army still holds as a pending refund, and nothing else', () => {
		expect(pendingRefund([withStake(1, ARMY_STATUS.Failed, 10n)])).toBe(10n);
		// Already written: the army holds nothing.
		expect(pendingRefund([withStake(1, ARMY_STATUS.Failed, 0n)])).toBe(0n);
		// A missed deployment is burned, not refunded; a cancelled one is
		// refunded at once.
		expect(pendingRefund([withStake(1, ARMY_STATUS.Unrevealed, 10n)])).toBe(0n);
		expect(pendingRefund([withStake(1, ARMY_STATUS.Cancelled, 0n)])).toBe(0n);
		// Only the most recent army's: that is the one the contract settles.
		expect(
			pendingRefund([
				withStake(1, ARMY_STATUS.Failed, 10n),
				withStake(2, ARMY_STATUS.Deployed, 10n),
			]),
		).toBe(0n);
	});
});

describe('the armies store', () => {
	function raw(nonce: number, status: number) {
		return {
			id: army(nonce),
			owner: OWNER,
			status,
			deployedIn: 3n,
			spawnPoint: 0n,
			king: 0n,
			stake: 10n,
		};
	}

	it('reads the account’s armies and selects one', async () => {
		const account = writable<`0x${string}` | undefined>(OWNER);
		const calls: string[] = [];
		const armies = createArmies({
			account,
			contract: {
				address: '0x2222222222222222222222222222222222222222',
				abi: [],
			},
			publicClient: {
				readContract: (async ({functionName}: {functionName: string}) => {
					calls.push(functionName);
					if (functionName === 'getArmiesOf') {
						return [raw(1, ARMY_STATUS.Failed), raw(2, ARMY_STATUS.Deploying)];
					}
					return army(3);
				}) as never,
			},
		});
		expect(get(armies.active)).toBeUndefined();
		await armies.update();
		expect(calls.sort()).toEqual(['getArmiesOf', 'getNextArmy']);
		expect(get(armies.active)).toBe(army(2));
		expect(get(armies.activeArmy)?.status).toBe(ARMY_STATUS.Deploying);

		// Signed out: nobody is played.
		account.set(undefined);
		await armies.update();
		expect(get(armies.active)).toBeUndefined();
	});
});
