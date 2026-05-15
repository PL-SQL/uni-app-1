const colorImages = {
  '#2979FF': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48cmVjdCBmaWxsPSIjMjk3OUZGIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIvPjwvc3ZnPg==',
  '#4CAF50': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48cmVjdCBmaWxsPSIjNENBRjUwIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIvPjwvc3ZnPg==',
  '#FF9800': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48cmVjdCBmaWxsPSIjRkY5ODAwIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIvPjwvc3ZnPg==',
  '#E91E63': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48cmVjdCBmaWxsPSIjRTkxRTYzIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIvPjwvc3ZnPg==',
  '#9C27B0': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48cmVjdCBmaWxsPSIjOUMyN0IwIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIvPjwvc3ZnPg==',
  '#00BCD4': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48cmVjdCBmaWxsPSIjMEJDRDQ0IiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIvPjwvc3ZnPg=='
}

const base64chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/='

function base64Encode(str) {
  let result = ''
  let i = 0
  str = unescape(encodeURIComponent(str))
  
  while (i < str.length) {
    const c1 = str.charCodeAt(i++) || 0
    const c2 = str.charCodeAt(i++) || 0
    const c3 = str.charCodeAt(i++) || 0
    
    const a = c1 >> 2
    const b = ((c1 & 3) << 4) | (c2 >> 4)
    const c = ((c2 & 15) << 2) | (c3 >> 6)
    const d = c3 & 63
    
    result += base64chars[a] + base64chars[b]
    result += (i > str.length) ? '=' : base64chars[c]
    result += (i > str.length + 1) ? '=' : base64chars[d]
  }
  
  return result
}

export function createPlaceholder(width, height, color = '#2979FF') {
  if (colorImages[color]) {
    return colorImages[color]
  }
  
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect fill="${color}" width="${width}" height="${height}"/></svg>`
  return 'data:image/svg+xml;base64,' + base64Encode(svg)
}

export const colors = ['#2979FF', '#4CAF50', '#FF9800', '#E91E63', '#9C27B0', '#00BCD4']

export function getRandomColor() {
  return colors[Math.floor(Math.random() * colors.length)]
}
