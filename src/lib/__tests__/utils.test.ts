import { slugify, formatFileSize, truncate, capitalize, getInitials } from '../utils'

describe('Utils', () => {
  describe('slugify', () => {
    it('converts text to slug', () => {
      expect(slugify('Hello World')).toBe('hello-world')
      expect(slugify('Test  Multiple   Spaces')).toBe('test-multiple-spaces')
      expect(slugify('Special!@#Characters')).toBe('specialcharacters')
    })
  })

  describe('formatFileSize', () => {
    it('formats bytes correctly', () => {
      expect(formatFileSize(0)).toBe('0 Bytes')
      expect(formatFileSize(1024)).toBe('1 KB')
      expect(formatFileSize(1048576)).toBe('1 MB')
      expect(formatFileSize(1073741824)).toBe('1 GB')
    })
  })

  describe('truncate', () => {
    it('truncates text to specified length', () => {
      const text = 'This is a long text that needs truncating'
      expect(truncate(text, 10)).toBe('This is a ...')
      expect(truncate('Short', 10)).toBe('Short')
    })
  })

  describe('capitalize', () => {
    it('capitalizes first letter', () => {
      expect(capitalize('hello')).toBe('Hello')
      expect(capitalize('world')).toBe('World')
    })
  })

  describe('getInitials', () => {
    it('gets initials from name', () => {
      expect(getInitials('John Doe')).toBe('JD')
      expect(getInitials('Jane Smith')).toBe('JS')
      expect(getInitials('One Two Three')).toBe('OT')
    })
  })
})
