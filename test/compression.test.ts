import { expect, it } from 'vitest'
import { compress, decompress } from '~/utils'

it.each([
  ['gzip;q=0, br', 'br'],
  ['br;q=0.8, gzip;q=0.2', 'br'],
  ['GZIP', 'gzip'],
  ['*;q=0.5, br;q=0', 'gzip'],
  ['gzip, br', 'gzip'],
  ['*', 'br'],
])('negotiates %s', (acceptEncoding, expected) => {
  const { encoding, data } = compress('hello', { acceptEncoding })
  expect(encoding).toBe(expected)
  expect(decompress(data, { contentEncoding: encoding })).toBe('hello')
})

it.each(['notgzip', 'br;q=0, gzip;q=0', '*;q=0', 'gzip;q=0.5, identity;q=1'])('declines %s', (acceptEncoding) => {
  expect(() => compress('hello', { acceptEncoding })).toThrow()
})
