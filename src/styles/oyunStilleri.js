import { StyleSheet } from 'react-native';

const stiller = StyleSheet.create({
  disKapsayici: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  kart: {
    width: '100%',
    maxWidth: 430,
    borderRadius: 22,
    padding: 22,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  baslik: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  emoji: {
    fontSize: 72,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 8,
  },
  mesaj: {
    fontSize: 16,
    color: '#E6EAF2',
    textAlign: 'center',
    marginBottom: 20,
  },
  statSatiri: {
    marginBottom: 14,
  },
  statBaslikSatiri: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 7,
  },
  statEtiketi: {
    fontSize: 15,
    color: '#F5F7FB',
    fontWeight: '600',
  },
  statDegeri: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  cubukDis: {
    height: 12,
    borderRadius: 99,
    overflow: 'hidden',
  },
  cubukIc: {
    height: '100%',
    borderRadius: 99,
  },
  puanKutusu: {
    marginTop: 6,
    marginBottom: 18,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  puanYazisi: {
    textAlign: 'center',
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  enYuksekPuanYazisi: {
    textAlign: 'center',
    fontSize: 14,
    color: '#DCE7FF',
    fontWeight: '600',
    marginTop: 4,
  },
  butonSatiri: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  buton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 4,
  },
  butonDevreDisi: {
    opacity: 0.55,
  },
  butonYazisi: {
    fontSize: 15,
    color: '#22324D',
    fontWeight: '700',
  },
  yenidenBaslaAlan: {
    marginTop: 14,
  },
});

export default stiller;
