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
const plaintext = () => screen.getByLabelText<HTMLTextAreaElement>('Text');
const type = (element: HTMLElement, value: string) => fireEvent.change(element, { target: { value } });
const asks = () => !!screen.queryByRole('alertdialog');
const reloadAsks = () => !window.dispatchEvent(new Event('beforeunload', { cancelable: true }));

test('editing marks the results outdated and undoing restores them', () => {
  render(<EncryptScreen />);
  type(plaintext(), 'Hi!');
  fireEvent.click(button('Encrypt'));
  type(plaintext(), 'Hi!x');
  expect(screen.getByText('Text changed')).toBeTruthy();
  expect(button('Copy cipher').disabled).toBe(true);
  type(plaintext(), 'Hi!');
  expect(screen.queryByText('Text changed')).toBeNull();
  expect(button('Copy cipher').disabled).toBe(false);
});

test('Random asks only when the text was typed or copied', () => {
  render(<EncryptScreen />);
  fireEvent.click(button('Random'));
  fireEvent.click(button('Random'));
  expect(asks()).toBe(false);
  fireEvent.copy(plaintext());
  fireEvent.click(button('Random'));
  expect(asks()).toBe(true);
});

test('typed text is protected from Random, trash and reload', () => {
  render(<EncryptScreen />);
  expect(reloadAsks()).toBe(false);
  type(plaintext(), 'secret');
  expect(reloadAsks()).toBe(true);
  fireEvent.click(button('Clear'));
  expect(asks()).toBe(true);
});

test.each([
  ['', '', 'No checksums entered, so copying mistakes were not checked.'],
  ['256', '', 'No key checksum entered, so copying mistakes in the key were not checked.'],
  ['256', '041', 'The key and cipher match their checksums.'],
])('says what was checked (%s %s)', (cipherChecksum, keyChecksum, note) => {
  render(<DecryptScreen />);
  type(screen.getByLabelText('Cipher'), '977279');
  type(screen.getByLabelText('Key'), '105936');
  type(screen.getByLabelText('Cipher checksum (optional)'), cipherChecksum);
  type(screen.getByLabelText('Key checksum (optional)'), keyChecksum);
  fireEvent.click(button('Decrypt'));
  expect(screen.getByText(note)).toBeTruthy();
});

const openKeyOnly = () => {
  render(<EncryptScreen />);
  fireEvent.click(screen.getAllByRole('button', { name: 'Generate a key only' })[0]);
};

test('makes three key digits per character and replaces them without asking', () => {
  openKeyOnly();
  expect(reloadAsks()).toBe(false);
  type(screen.getByLabelText('Number of characters to encrypt'), '4');
  fireEvent.click(button('Generate key'));
  expect(screen.getByText(/^\d{3}( \d{3}){3}$/)).toBeTruthy();
  expect(reloadAsks()).toBe(true);
  fireEvent.click(button('Generate key'));
  expect(asks()).toBe(false);
});

test('closing loses the key without asking', async () => {
  openKeyOnly();
  fireEvent.click(button('Generate key'));
  fireEvent.click(button('Close'));
  expect(asks()).toBe(false);
  await waitFor(() => expect(reloadAsks()).toBe(false));
  fireEvent.click(screen.getAllByRole('button', { name: 'Generate a key only' })[0]);
  expect(screen.queryByRole('button', { name: 'Copy key' })).toBeNull();
});

test.each(['', '0', '129', '2.5'])('refuses "%s" characters', (characters) => {
  openKeyOnly();
  type(screen.getByLabelText('Number of characters to encrypt'), characters);
  fireEvent.click(button('Generate key'));
  expect(screen.getByText('Enter a number of characters from 1 to 128.')).toBeTruthy();
  expect(screen.getByText('Your key will appear here.')).toBeTruthy();
});

test('the shortcut in Generate key only does not also encrypt', () => {
  openKeyOnly();
  fireEvent.keyDown(screen.getByLabelText('Number of characters to encrypt'), { key: 'Enter', ctrlKey: true });
  expect(screen.queryByText('Your key will appear here.')).toBeNull();
  expect(screen.queryByText(/text to encrypt|Enter the text/)).toBeNull();
  expect(screen.queryByRole('button', { name: 'Copy cipher', hidden: true })).toBeNull();
});
