import {
  getInitials,
  isValidUrl,
  sanitizeAspectRatio,
  sanitizeCssLength,
  sanitizeMediaUrl,
  sanitizeUrl
} from './string.utils';

describe('string utils', () => {
  describe('getInitials', () => {
    it.each([
      ['One Name', 'FirstName', 'FI'],
      ['Two names', 'FirstName LastName', 'FL'],
      ['Three names', 'FirstName SecondName LastName', 'FL'],
      ['Four names', 'FirstName SecondName LastName SecondLastName', 'FL'],
      ['Many words capped to 2 chars', 'A B C D E F G H I J', 'AC'],
      ['Blank string returns empty', '   ', '']
    ])('%s', (_, name, expected) => {
      expect(getInitials(name)).toEqual(expected);
    });
  });

  describe('isValidUrl', () => {
    it.each([
      ['undefined', undefined, false],
      ['url invalid', 'text', false],
      ['javascript scheme rejected', 'javascript:alert(1)', false],
      [
        'data scheme rejected',
        'data:text/html,<script>alert(1)</script>',
        false
      ],
      ['control chars rejected', '\r\nhttps://www.google.com\t', false],
      ['url valid', 'https://www.google.com', true]
    ])('%s', (_, url, expected) => {
      expect(isValidUrl(url)).toEqual(expected);
    });
  });

  describe('sanitizeUrl', () => {
    it.each([
      ['undefined returns fallback', undefined, '#'],
      ['empty string returns fallback', '   ', '#'],
      ['javascript URI blocked', 'javascript:alert(1)', '#'],
      ['mixed-case javascript URI blocked', 'JaVaScRiPt:alert(1)', '#'],
      [
        'control-char obfuscated javascript URI blocked',
        'java\x00script:alert(1)',
        '#'
      ],
      [
        'zero-width obfuscated javascript URI blocked',
        'java\u200Bscript:alert(1)',
        '#'
      ],
      ['data URI blocked', 'data:text/html,<script>alert(1)</script>', '#'],
      ['vbscript URI blocked', 'vbscript:msgbox(1)', '#'],
      ['unknown scheme blocked', 'custom-evil:payload', '#'],
      ['protocol-relative URL blocked', '//evil.example/phish', '#'],
      ['backslash protocol-relative URL blocked', '/\\evil.example/phish', '#'],
      ['leading backslash URL blocked', '\\\\evil.example/phish', '#'],
      [
        'https URL allowed',
        'https://creativecode.com.co',
        'https://creativecode.com.co'
      ],
      [
        'mailto URL allowed',
        'mailto:info@creativecode.com.co',
        'mailto:info@creativecode.com.co'
      ],
      [
        'relative path allowed',
        '/docs/getting-started',
        '/docs/getting-started'
      ],
      ['hash anchor allowed', '#section-1', '#section-1'],
      ['plain relative segment allowed', 'docs/page', 'docs/page']
    ])('%s', (_, url, expected) => {
      expect(sanitizeUrl(url)).toEqual(expected);
    });
  });

  describe('sanitizeMediaUrl', () => {
    it.each([
      ['mailto blocked for media', 'mailto:test@example.com', ''],
      ['tel blocked for media', 'tel:+123456789', ''],
      ['protocol-relative blocked', '//evil.example/img.png', ''],
      ['data URI blocked', 'data:image/svg+xml;base64,PHN2Zz4=', ''],
      [
        'https allowed',
        'https://example.com/a.png',
        'https://example.com/a.png'
      ],
      ['relative path allowed', '/images/a.png', '/images/a.png']
    ])('%s', (_, url, expected) => {
      expect(sanitizeMediaUrl(url)).toEqual(expected);
    });
  });

  describe('sanitizeCssLength & sanitizeAspectRatio', () => {
    it('allows safe CSS lengths and rejects CSS injection payloads', () => {
      expect(sanitizeCssLength(100)).toBe('100px');
      expect(sanitizeCssLength('4rem')).toBe('4rem');
      expect(sanitizeCssLength('50%')).toBe('50%');
      expect(sanitizeCssLength(-10)).toBeUndefined();
      expect(sanitizeCssLength(Number.NaN)).toBeUndefined();
      expect(
        sanitizeCssLength('4rem; position: fixed; inset: 0')
      ).toBeUndefined();
    });

    it('allows safe aspect ratios and rejects CSS injection payloads', () => {
      expect(sanitizeAspectRatio('16/9')).toBe('16/9');
      expect(sanitizeAspectRatio('16 / 9')).toBe('16 / 9');
      expect(sanitizeAspectRatio('auto')).toBe('auto');
      expect(
        sanitizeAspectRatio('16/9; background: url(https://evil.example)')
      ).toBeUndefined();
    });
  });
});
