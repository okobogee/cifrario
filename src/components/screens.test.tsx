// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, expect, test } from 'vitest';
import { DecryptScreen } from './decrypt-screen';
import { EncryptScreen } from './encrypt-screen';

beforeAll(() => {
  window.matchMedia = () =>
    ({ matches: true, addEventListener: () => {}, removeEventListener: () => {} }) as unknown as MediaQueryList;
  Element.prototype.scrollIntoView = () => {};
});
afterEach(cleanup);

const button = (name: string) => screen.getByRole<HTMLButtonElement>('button', { name });
const plaintext = () => screen.getByLabelText<HTMLTextAreaElement>('Plaintext');
const type = (element: HTMLElement, value: string) => fireEvent.change(element, { target: { value } });
const asks = () => !!screen.queryByRole('alertdialog');
const reloadAsks = () => !window.dispatchEvent(new Event('beforeunload', { cancelable: true }));

test('editing marks the results outdated and undoing restores them', () => {
  render(<EncryptScreen />);
  type(plaintext(), 'Hi!');
  fireEvent.click(button('Encrypt'));
  type(plaintext(), 'Hi!x');
  expect(screen.getByText('Plaintext changed')).toBeTruthy();
  expect(button('Copy Cipher').disabled).toBe(true);
  type(plaintext(), 'Hi!');
  expect(screen.queryByText('Plaintext changed')).toBeNull();
  expect(button('Copy Cipher').disabled).toBe(false);
});

test('Generate asks only when the Plaintext was typed or copied', () => {
  render(<EncryptScreen />);
  fireEvent.click(button('Generate'));
  fireEvent.click(button('Generate'));
  expect(asks()).toBe(false);
  fireEvent.copy(plaintext());
  fireEvent.click(button('Generate'));
  expect(asks()).toBe(true);
});

test('typed Plaintext is protected from Generate, trash and reload', () => {
  render(<EncryptScreen />);
  expect(reloadAsks()).toBe(false);
  type(plaintext(), 'secret');
  expect(reloadAsks()).toBe(true);
  fireEvent.click(button('Clear'));
  expect(asks()).toBe(true);
});

test.each([
  ['', '', 'Unable to check the integrity of the Cipher and Key, as their checksums weren’t provided.'],
  ['256', '', 'Unable to check the Key’s integrity, as its checksum wasn’t provided.'],
  ['256', '041', 'The Cipher and Key match their checksums.'],
])('says what was checked (%s %s)', (cipherChecksum, keyChecksum, note) => {
  render(<DecryptScreen />);
  type(screen.getByLabelText('Cipher'), '977279');
  type(screen.getByLabelText('Key'), '105936');
  type(screen.getByLabelText('Cipher checksum'), cipherChecksum);
  type(screen.getByLabelText('Key checksum'), keyChecksum);
  fireEvent.click(button('Decrypt'));
  expect(screen.getByText(note)).toBeTruthy();
});
