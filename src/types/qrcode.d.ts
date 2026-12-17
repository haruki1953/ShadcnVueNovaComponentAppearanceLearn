declare module 'qrcode' {
  interface QRCodeToStringOptions {
    type?: 'svg' | 'utf8' | 'terminal'
    margin?: number
    width?: number
    color?: { dark?: string, light?: string }
  }

  const QRCode: {
    toString: (text: string, options?: QRCodeToStringOptions) => Promise<string>
  }
  export default QRCode
}
