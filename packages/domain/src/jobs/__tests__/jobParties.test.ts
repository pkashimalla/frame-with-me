import {
  assertDepositPayer,
  assertNotSelfAccept,
  resolveJobParties,
} from '../jobParties';

describe('jobParties', () => {
  it('resolves parties with hirer as deposit payer', () => {
    expect(resolveJobParties({ hirerUserId: 'a', workerUserId: 'b' })).toEqual({
      hirerUserId: 'a',
      workerUserId: 'b',
      depositPayerUserId: 'a',
    });
  });

  it('blocks self-accept', () => {
    expect(() => assertNotSelfAccept('a', 'a')).toThrow('self_accept_blocked');
    expect(() => resolveJobParties({ hirerUserId: 'a', workerUserId: 'a' })).toThrow(
      'self_accept_blocked',
    );
  });

  it('requires hirer for deposit', () => {
    expect(() => assertDepositPayer('a', 'b')).toThrow('deposit_payer_must_be_hirer');
    expect(() => assertDepositPayer('a', 'a')).not.toThrow();
  });
});
