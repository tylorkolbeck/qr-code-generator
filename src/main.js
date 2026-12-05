import QRCodeStyling from 'qr-code-styling';

const $ = (id) => document.getElementById(id);

let logoDataUrl = '';

const qrCode = new QRCodeStyling({
  width: 320,
  height: 320,
  type: 'svg',
  data: 'https://example.com',
  margin: 10,
  qrOptions: { errorCorrectionLevel: 'M' },
  dotsOptions: { color: '#111827', type: 'rounded' },
  backgroundOptions: { color: '#ffffff' },
  cornersSquareOptions: { color: '#111827', type: 'extra-rounded' },
  cornersDotOptions: { color: '#111827', type: 'dot' },
  imageOptions: { crossOrigin: 'anonymous', margin: 6, imageSize: 0.3 },
});

qrCode.append($('qr-container'));

function getOptions() {
  const size = Math.max(128, Math.min(2048, Number($('qr-size').value) || 320));
  const useGrad = $('dots-use-gradient').checked;
  const transparentBg = $('bg-transparent').checked;

  const dotsOptions = {
    type: $('dots-type').value,
  };

  if (useGrad) {
    const deg = Number($('dots-grad-rot').value) || 0;
    dotsOptions.color = undefined;
    dotsOptions.gradient = {
      type: $('dots-grad-type').value,
      rotation: (deg * Math.PI) / 180,
      colorStops: [
        { offset: 0, color: $('dots-grad-1').value },
        { offset: 1, color: $('dots-grad-2').value },
      ],
    };
  } else {
    dotsOptions.gradient = undefined;
    dotsOptions.color = $('dots-color').value;
  }

  return {
    width: size,
    height: size,
    data: $('qr-data').value || ' ',
    margin: Number($('qr-margin').value) || 0,
    qrOptions: {
      errorCorrectionLevel: $('qr-ec').value,
    },
    dotsOptions,
    cornersSquareOptions: {
      type: $('corner-sq-type').value,
      color: $('corner-sq-color').value,
    },
    cornersDotOptions: {
      type: $('corner-dot-type').value,
      color: $('corner-dot-color').value,
    },
    backgroundOptions: {
      color: transparentBg ? 'transparent' : $('bg-color').value,
    },
    image: logoDataUrl || undefined,
    imageOptions: {
      hideBackgroundDots: true,
      imageSize: Number($('logo-size').value),
      margin: 6,
    },
  };
}

function updateQR() {
  $('dots-solid-wrap').classList.toggle('hidden', $('dots-use-gradient').checked);
  $('dots-gradient-wrap').classList.toggle('hidden', !$('dots-use-gradient').checked);
  $('bg-color-wrap').classList.toggle('hidden', $('bg-transparent').checked);
  qrCode.update(getOptions());
}

// Bind all inputs
document.querySelectorAll('input, select, textarea').forEach((el) => {
  if (el.type === 'file') return;
  el.addEventListener('input', updateQR);
  el.addEventListener('change', updateQR);
});

// Logo upload
$('logo-file').addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    logoDataUrl = reader.result;
    $('qr-ec').value = 'H'; // Bump error correction for scannability
    updateQR();
  };
  reader.readAsDataURL(file);
});

$('clear-logo').addEventListener('click', () => {
  logoDataUrl = '';
  $('logo-file').value = '';
  updateQR();
});

// Downloads
$('dl-png').addEventListener('click', () => {
  qrCode.download({ name: 'qr-code', extension: 'png' });
});

$('dl-svg').addEventListener('click', () => {
  qrCode.download({ name: 'qr-code', extension: 'svg' });
});