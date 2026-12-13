import React, { useState, useEffect, useRef } from 'react'; import {
  View, Text, TouchableOpacity,
  ScrollView, StyleSheet, StatusBar
} from 'react-native';

const iltifatlar = [
  "Gülüşün bütün günü güzelleştiriyor. 💙",
  "Sen benim en güzel tesadüfümsün.",
  "Gözlerin ayrı bir dünya.",
  "Kalbin güzelliğinle yarışıyor.",
  "Sen olduğun yerde her şey güzel.",
  "Varlığın insana huzur veriyor.",
  "Sen gerçekten çok özelsin.",
  "Gülüşün hiç eksilmesin.",
  "İyi ki varsın.",
  "Senin enerjin bambaşka.",
  "Her halinle çok güzelsin.",
  "Sen mutluluğun en güzel halisin.",
  "Dünyada bir tane sen varsın.",
  "Seninle her şey daha anlamlı.",
  "Güzelliğin kelimelere sığmıyor.",
  "Sesin bile insana huzur veriyor.",
  "Sen çok güzel bir kalbe sahipsin.",
  "Hayat seninle daha renkli.",
  "Senin yerin her zaman ayrı.",
  "Bir gülüşün yeter.",
  "Senin kadar özel biri zor bulunur.",
  "İçindeki güzellik yüzüne yansıyor.",
  "Sen her zaman değerlisin.",
  "Dünyanın en güzel ayrıntısısın.",
  "Seninle zaman daha güzel geçiyor.",
  "Bakışların çok şey anlatıyor.",
  "Gülüşünde tarif edemediğim bir güzellik var.",
  "Sen huzurun diğer adısın.",
  "Her gün daha da özel oluyorsun.",
  "Senin kalbin çok güzel.",
  "Varlığın en güzel hediye.",
  "Seninle sıradan günler bile özel.",
  "Gözlerinin güzelliği bambaşka.",
  "Sen bir tanesin.",
  "İçtenliğin seni çok özel yapıyor.",
  "Senin gibi biri unutulmaz.",
  "Gülüşün dünyaya bedel.",
  "Sen güzelliğin anlamısın.",
  "İyi ki yollarımız kesişmiş.",
  "Sen her şeyin en güzelisin.",
  "Ne kadar özel olduğunu bilmelisin.",
  "Seninle her an kıymetli.",
  "Kalbin hep böyle güzel kalsın.",
  "Sen bulunduğun yere ışık katıyorsun.",
  "Gözlerin yıldızlar gibi parlıyor.",
  "Senin mutluluğun çok değerli.",
  "Güzel ruhun her şeyden belli.",
  "Seninle hayat daha anlamlı.",
  "Her zaman kendin gibi güzel kal.",
  "Senin varlığın bile yeter.",
  "Sen çok güzel bir hikâyesin.",
  "Gülüşün en sevdiğim manzara.",
  "Senin düşüncelerin bile çok güzel.",
  "Neşen insana iyi geliyor.",
  "Seninle konuşmak çok güzel.",
  "Her şeyden önce çok değerlisin.",
  "Senin samimiyetin bambaşka.",
  "Güzelliğin sadece görünüşünde değil.",
  "Senin kalbin altın gibi.",
  "Dünyanın en güzel sürprizisin.",
  "Sen her zaman parlamayı başarıyorsun.",
  "Seninle her şey daha eğlenceli.",
  "Gözlerin huzur veriyor.",
  "Senin gülüşün hiç solmasın.",
  "Çok güzel bir insansın.",
  "Senin gibi olmak değil, sen olmak güzel.",
  "Her ayrıntın ayrı güzel.",
  "Seninle tanışmak büyük şans.",
  "Varlığın dünyayı güzelleştiriyor.",
  "Senin mutluluğun her şeye değer.",
  "İçindeki ışık hiç sönmesin.",
  "Sen çok kıymetlisin.",
  "Güzelliğin her gün yeniden fark ediliyor.",
  "Seninle geçen zaman çok değerli.",
  "Dünyada senin gibisi yok.",
  "Senin gülüşün ayrı bir mucize.",
  "Kalbin kadar güzel bir hayatın olsun.",
  "Senin yanında insan kendini iyi hissediyor.",
  "Sen en güzel duygulara layıksın.",
  "Her zaman özel kalacaksın.",
  "Senin bakışların unutulmaz.",
  "İçtenliğin çok etkileyici.",
  "Sen hayatın güzel tarafısın.",
  "Gülüşün içimi ısıtıyor.",
  "Seninle her an bir başka güzel.",
  "Sen çok güzel bir detaysın.",
  "Senin değerin hiçbir şeyle ölçülmez.",
  "Güzelliğin kendine has.",
  "Seninle dünya daha güzel.",
  "Senin neşen bulaşıcı.",
  "Senin kalbin çok kıymetli.",
  "Her gün kendinle gurur duymalısın.",
  "Senin gibi biri kolay karşıma çıkmaz.",
  "Senin varlığın bir mutluluk sebebi.",
  "Gözlerin en güzel hikâyeyi anlatıyor.",
  "Seninle her şeyin tadı başka.",
  "Senin güzelliğin tarif edilemez.",
  "Sen hep güzel şeyleri hak ediyorsun.",
  "Sen benim için çok özelsin.",
  "İyi ki bu dünyadasın.",
  "Senin gülüşün her şeye değer.",
  "Rana, sen bir tanesin. 💙"
];

export default function App() {
  const [iltifat, setIltifat] = useState('');
  const [favoriler, setFavoriler] = useState([]);
  const [sayfa, setSayfa] = useState('ana');

const [kalanIltifatlar, setKalanIltifatlar] = useState([...iltifatlar]);

function yeniIltifat() {
  let havuz = kalanIltifatlar;

  if (havuz.length === 0) {
    havuz = [...iltifatlar];
  }

  const index = Math.floor(Math.random() * havuz.length);
  const secilen = havuz[index];

  setIltifat(secilen);
  setKalanIltifatlar(havuz.filter((_, i) => i !== index));
}

  
  

  function favoriyeEkle() {
    if (iltifat && !favoriler.includes(iltifat)) {
      setFavoriler([...favoriler, iltifat]);
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.logo}>RANA 💙</Text>

      <View style={styles.tabs}>
        <TouchableOpacity onPress={() => setSayfa('ana')}>
          <Text style={styles.tab}>Ana Sayfa</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setSayfa('favori')}>
          <Text style={styles.tab}>♡ Favoriler</Text>
        </TouchableOpacity>
      </View>

      {sayfa === 'ana' ? (
        <View style={styles.content}>
          <Text style={styles.welcome}>
            Hoş geldin aşkım ranamm 💙
          </Text>

          <Text style={styles.subtitle}>
            Bugün sana güzel bir şey söylemek istiyorum...
          </Text>

          <View style={styles.card}>
            <Text style={styles.compliment}>
              {iltifat || 'Bir iltifat görmek için butona dokun 💙'}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.button}
          onPress={() => yeniIltifat()}
          >
            <Text style={styles.buttonText}>
              Bana bir iltifat söyle 💙
            </Text>
          </TouchableOpacity>

          {iltifat !== '' && (
            <TouchableOpacity
              style={styles.favoriteButton}
              onPress={favoriyeEkle}
            >
              <Text style={styles.favoriteText}>
                ♡ Favorilere ekle
              </Text>
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <ScrollView style={styles.favorites}>
          <Text style={styles.welcome}>Favorilerin 💙</Text>
          {favoriler.length === 0 ? (
            <Text style={styles.subtitle}>
              Henüz favori iltifatın yok.
            </Text>
          ) : favoriler.map((item, index) => (
            <Text key={index} style={styles.favoriteItem}>
              💙 {item}
            </Text>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101820',
    paddingTop: 65,
    paddingHorizontal: 22,
  },
  logo: {
    color: '#55B9FF',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 35,
  },
  tab: {
    color: '#55B9FF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcome: {
    color: 'white',
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 18,
  },
  subtitle: {
    color: '#AAB8C5',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#202E3A',
    borderRadius: 20,
    padding: 25,
    width: '100%',
    minHeight: 140,
    justifyContent: 'center',
    marginBottom: 25,
  },
  compliment: {
    color: 'white',
    fontSize: 20,
    textAlign: 'center',
    lineHeight: 30,
  },
  button: {
    backgroundColor: '#168BDB',
    padding: 18,
    borderRadius: 15,
    width: '100%',
  },
  buttonText: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  favoriteButton: {
    padding: 15,
  },
  favoriteText: {
    color: '#55B9FF',
    fontSize: 16,
  },
  favorites: {
    flex: 1,
  },
  favoriteItem: {
    color: 'white',
    backgroundColor: '#202E3A',
    padding: 17,
    borderRadius: 12,
    marginBottom: 12,
    fontSize: 16,
  },
});
