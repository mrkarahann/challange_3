import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, Animated, Easing } from 'react-native';
import EylemButonu from '../components/EylemButonu';
import StatCubugu from '../components/StatCubugu';
import { OYUN_AKISI } from '../game/ayarlar';
import { eylemUygula, ruhHali, yeniOyunDurumu, zamanIlerle } from '../game/motor';
import { enYuksekPuaniKaydet, enYuksekPuaniYukle } from '../storage/skorDeposu';
import stiller from '../styles/oyunStilleri';

export default function OyunEkrani() {
  const [durum, setDurum] = useState(yeniOyunDurumu);
  const [enYuksekPuan, setEnYuksekPuan] = useState(0);
  const [depoHazirMi, setDepoHazirMi] = useState(false);

  const kartGirisAnimasyonu = useRef(new Animated.Value(0)).current;
  const emojiZiplamaAnimasyonu = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(kartGirisAnimasyonu, {
      toValue: 1,
      duration: 500,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [kartGirisAnimasyonu]);

  useEffect(() => {
    const enYuksekPuaniGetir = async () => {
      const yukluPuan = await enYuksekPuaniYukle();
      setEnYuksekPuan(yukluPuan);
      setDepoHazirMi(true);
    };

    enYuksekPuaniGetir();
  }, []);

  useEffect(() => {
    if (!depoHazirMi) {
      return;
    }

    if (durum.puan > enYuksekPuan) {
      setEnYuksekPuan(durum.puan);
      enYuksekPuaniKaydet(durum.puan);
    }
  }, [durum.puan, enYuksekPuan, depoHazirMi]);

  useEffect(() => {
    Animated.sequence([
      Animated.timing(emojiZiplamaAnimasyonu, {
        toValue: 1.18,
        duration: 130,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(emojiZiplamaAnimasyonu, {
        toValue: 1,
        duration: 130,
        easing: Easing.in(Easing.quad),
        useNativeDriver: true,
      }),
    ]).start();
  }, [durum.aclik, durum.mutluluk, durum.oyunBittiMi, emojiZiplamaAnimasyonu]);

  useEffect(() => {
    const sayaç = setInterval(() => {
      setDurum((oncekiDurum) => {
        if (oncekiDurum.oyunBittiMi) {
          return oncekiDurum;
        }

        return zamanIlerle(oncekiDurum);
      });
    }, OYUN_AKISI.sureMs);

    return () => clearInterval(sayaç);
  }, []);

  const guncelRuhHali = useMemo(() => ruhHali(durum), [durum]);
  const kartAnimasyonStili = {
    opacity: kartGirisAnimasyonu,
    transform: [
      {
        translateY: kartGirisAnimasyonu.interpolate({
          inputRange: [0, 1],
          outputRange: [20, 0],
        }),
      },
    ],
  };

  const emojiAnimasyonStili = {
    transform: [{ scale: emojiZiplamaAnimasyonu }],
  };

  const besle = () => {
    setDurum((oncekiDurum) => eylemUygula(oncekiDurum, 'besle'));
  };

  const oyna = () => {
    setDurum((oncekiDurum) => eylemUygula(oncekiDurum, 'oyna'));
  };

  const yenidenBasla = () => {
    setDurum(yeniOyunDurumu());
  };

  return (
    <View style={[stiller.disKapsayici, { backgroundColor: guncelRuhHali.arkaPlan }]}>
      <Animated.View style={[stiller.kart, kartAnimasyonStili]}>
        <Text style={stiller.baslik}>Dijital Evcil Hayvan</Text>
        <Animated.Text style={[stiller.emoji, emojiAnimasyonStili]}>{guncelRuhHali.emoji}</Animated.Text>
        <Text style={stiller.mesaj}>{guncelRuhHali.mesaj}</Text>

        <StatCubugu
          etiket="Açlık"
          deger={durum.aclik}
          ilerlemeRengi="#FF8A80"
          arkaPlanRengi="rgba(255, 138, 128, 0.25)"
          stiller={stiller}
        />

        <StatCubugu
          etiket="Mutluluk"
          deger={durum.mutluluk}
          ilerlemeRengi="#A5D6A7"
          arkaPlanRengi="rgba(165, 214, 167, 0.25)"
          stiller={stiller}
        />

        <View style={stiller.puanKutusu}>
          <Text style={stiller.puanYazisi}>Puan: {durum.puan}</Text>
          <Text style={stiller.enYuksekPuanYazisi}>En Yüksek: {enYuksekPuan}</Text>
        </View>

        <View style={stiller.butonSatiri}>
          <EylemButonu yazi="Besle" onPress={besle} stiller={stiller} devreDisi={durum.oyunBittiMi} />
          <EylemButonu yazi="Oyna" onPress={oyna} stiller={stiller} devreDisi={durum.oyunBittiMi} />
        </View>

        {durum.oyunBittiMi && (
          <View style={stiller.yenidenBaslaAlan}>
            <EylemButonu yazi="Yeniden Başla" onPress={yenidenBasla} stiller={stiller} />
          </View>
        )}
      </Animated.View>
    </View>
  );
}
