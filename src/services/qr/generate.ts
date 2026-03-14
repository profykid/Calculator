import QRCode from 'qrcode';

export async function generateDeviceQrCode(url: string) {
  return QRCode.toDataURL(url, {
    margin: 1,
    color: { dark: '#0b1220', light: '#ffffff' }
  });
}
