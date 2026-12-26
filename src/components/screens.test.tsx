// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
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

const openKeyOnly = () => {
  render(<EncryptScreen />);
  fireEvent.click(button('Key Only'));
};

test('makes three Key digits per character and replaces them without asking', () => {
  openKeyOnly();
  expect(reloadAsks()).toBe(false);
  type(screen.getByLabelText('Number of characters to encrypt'), '4');
  fireEvent.click(button('Make Key'));
  expect(screen.getByText(/^\d{3}( \d{3}){3}$/)).toBeTruthy();
  expect(reloadAsks()).toBe(true);
  fireEvent.click(button('Make Key'));
  expect(asks()).toBe(false);
});

test('closing loses the Key without asking', async () => {
  openKeyOnly();
  fireEvent.click(button('Make Key'));
  fireEvent.click(button('Close'));
  expect(asks()).toBe(false);
  await waitFor(() => expect(reloadAsks()).toBe(false));
  fireEvent.click(button('Key Only'));
  expect(screen.queryByRole('button', { name: 'Copy Key' })).toBeNull();
});

test.each(['', '0', '129', '2.5'])('refuses "%s" characters', (characters) => {
  openKeyOnly();
  type(screen.getByLabelText('Number of characters to encrypt'), characters);
  fireEvent.click(button('Make Key'));
  expect(screen.getByText('Enter a number of characters from 1 to 128.')).toBeTruthy();
  expect(screen.queryByText('Checksum')).toBeNull();
});

test('the shortcut in Key Only does not also encrypt', () => {
  openKeyOnly();
  fireEvent.keyDown(screen.getByLabelText('Number of characters to encrypt'), { key: 'Enter', ctrlKey: true });
  expect(screen.getByText('Checksum')).toBeTruthy();
  expect(screen.queryByText(/Plaintext to encrypt|Enter the Plaintext/)).toBeNull();
  expect(screen.queryByRole('button', { name: 'Copy Cipher', hidden: true })).toBeNull();
});
