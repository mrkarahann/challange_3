import { BASLANGIC_DURUMU, EYLEMLER, OYUN_AKISI, SINIRLAR } from './ayarlar';

const sinirla = (deger) => Math.max(SINIRLAR.min, Math.min(SINIRLAR.max, deger));

export const yeniOyunDurumu = () => ({ ...BASLANGIC_DURUMU });

export const oyunBittiMi = (aclik, mutluluk) =>
  aclik >= SINIRLAR.max || mutluluk <= SINIRLAR.min;

export const zamanIlerle = (durum) => {
  const aclik = sinirla(durum.aclik + OYUN_AKISI.aclikArtis);
  const mutluluk = sinirla(durum.mutluluk - OYUN_AKISI.mutlulukAzalis);
  const bittiMi = oyunBittiMi(aclik, mutluluk);

  return {
    ...durum,
    aclik,
    mutluluk,
    puan: bittiMi ? durum.puan : durum.puan + OYUN_AKISI.puanArtis,
    oyunBittiMi: bittiMi,
  };
};

export const eylemUygula = (durum, eylemAdi) => {
  if (durum.oyunBittiMi) {
    return durum;
  }

  const eylem = EYLEMLER[eylemAdi];

  if (!eylem) {
    return durum;
  }

  const aclik = sinirla(durum.aclik + eylem.aclikDegisimi);
  const mutluluk = sinirla(durum.mutluluk + eylem.mutlulukDegisimi);
  const bittiMi = oyunBittiMi(aclik, mutluluk);

  return {
    ...durum,
    aclik,
    mutluluk,
    oyunBittiMi: bittiMi,
  };
};

export const ruhHali = (durum) => {
  if (durum.oyunBittiMi) {
    return {
      emoji: '💀',
      mesaj: 'Evcil hayvan çok yoruldu.',
      arkaPlan: '#4A1C1C',
    };
  }

  if (durum.aclik > 80) {
    return {
      emoji: '😫',
      mesaj: 'Çok açım, hemen besle!',
      arkaPlan: '#5A2A2A',
    };
  }

  if (durum.mutluluk < 30) {
    return {
      emoji: '😢',
      mesaj: 'Moralim bozuk, biraz oyun oynayalım.',
      arkaPlan: '#2B2A5A',
    };
  }

  if (durum.mutluluk > 80 && durum.aclik < 40) {
    return {
      emoji: '😄',
      mesaj: 'Harika hissediyorum!',
      arkaPlan: '#1E4D35',
    };
  }

  return {
    emoji: '🙂',
    mesaj: 'Şimdilik iyiyim.',
    arkaPlan: '#263B5A',
  };
};
