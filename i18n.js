'use strict';

const translations = {
  "tr": {
    "skip": "İçeriğe geç",
    "brandHome": "ADAGO ana sayfa",
    "navigation": "Ana menü",
    "menu": "Menü",
    "language": "Site dili",
    "theme": "Koyu tema",
    "play": "Mini oyunu dene",
    "how": "Nasıl oynanır?",
    "modes": "Oyun modları",
    "islands": "Adalar",
    "support": "Destek",
    "download": "İndir",
    "pages": "Sayfalar",
    "legal": "Yasal",
    "privacy": "Gizlilik Politikası",
    "terms": "Kullanım Şartları",
    "deletion": "Hesap Silme",
    "cookies": "Çerez Politikası",
    "footerDescription": "iOS ve Android için bir kelime ve mantık oyunu.",
    "copyright": "© 2026 ADAGO · Emre Yaldız. Tüm hakları saklıdır.",
    "locale": "tr_TR",
    "alternateLocale": "en_US",
    "hiddenRule": "Gizli kural oyunu",
    "heroFind": "Kuralı bul.",
    "heroReach": "Adaya geç.",
    "heroDescription": "Bir kelime söyle. Ada kabul etsin ya da geri çevirsin. İpuçlarını birleştir ve adanın gizli kuralını bul.",
    "explore": "Modları keşfet",
    "heroAlt": "Gün batımında turkuaz bir koy. İki ada sakini kıyıda ve teknede el sallıyor.",
    "quietCove": "Sessiz Koy",
    "wordAcceptedSample": "limon",
    "wordRejectedSample": "elma",
    "everyAnswer": "Her cevap",
    "isAClue": "bir ipucu.",
    "tryAWord": "Bir kelime dene",
    "tryAWordText": "Ada kelimen için kabul veya ret cevabı verir.",
    "lookForPattern": "Ortak noktayı ara",
    "lookForPatternText": "Kabul edilen ve geri çevrilen örnekleri karşılaştır.",
    "guessRule": "Kuralı tahmin et",
    "guessRuleText": "Deseni yakaladığında adanın kuralını söyle.",
    "sampleRound": "Örnek tur",
    "coveRule": "Sessiz Koy’un kuralı",
    "attemptedWords": "Denenen kelimeler",
    "accepted": "kabul",
    "rejected": "ret",
    "wordPrompt": "Sen hangi kelimeyi denerdin?",
    "wordPlaceholder": "Örneğin martı",
    "try": "Dene",
    "guessPrompt": "Sence gizli kural ne?",
    "chooseRule": "Bir kural seç",
    "ruleFive": "Beş harfi var.",
    "ruleEndsN": "Son harfi n.",
    "ruleHasM": "İçinde m var, a yok.",
    "ruleHasO": "İçinde o var.",
    "guess": "Tahmin et",
    "showRule": "Kuralı göster",
    "solutionStart": "Kabul edilen kelimelerde",
    "solutionMiddle": "harfi vardır,",
    "demoNoScript": "Kelime denemek ve tahmin göndermek için JavaScript gerekir. Örnekleri inceleyip kuralı açabilirsin.",
    "howToday": "Bugün nasıl oynayalım?",
    "systemMode": "Sistem Adası",
    "systemModeDescription": "Pratik yap ya da dereceli maçta kuralı rakibinden önce bul.",
    "freeMode": "Serbest Ada",
    "freeModeDescription": "Arkadaşına bir oda aç veya paylaştığı kodla odasına katıl.",
    "localMode": "Ada Sakini",
    "localModeDescription": "İki kişi tek telefonda oynayın. Gizli kuralı sırayla siz belirleyin.",
    "dailyMode": "Günlük Ada",
    "dailyModeDescription": "Her gün yeni bir kişisel bulmaca. Kelimeleri dene ve bugünün kuralını çöz.",
    "islandThemes": "Ada temaları",
    "sixIslands": "Altı ada, altı manzara.",
    "islandPicker": "Ada manzarası seç",
    "quietCoveAlt": "Gün batımında palmiye ve turkuaz suyla çevrili koy.",
    "nightArchipelago": "Gece Takımadaları",
    "nightArchipelagoAlt": "Gece ışıkları altındaki takımadalar.",
    "volcanoIsland": "Volkan Adası",
    "volcanoIslandAlt": "Volkanın kızıl ışığıyla aydınlanan ada.",
    "iceIsland": "Buz Adası",
    "iceIslandAlt": "Buz ve karla örtülü ada.",
    "lostTemple": "Kayıp Tapınak",
    "lostTempleAlt": "Yeşillikler arasındaki eski tapınak.",
    "inventorCove": "Mucit Koyu",
    "inventorCoveAlt": "İcatlar ve mekanik ayrıntılarla dolu bir koy.",
    "downloadDescription": "iOS ve Android için yakında.",
    "comingSoon": "Yakında",
    "homeTitle": "ADAGO — Kuralı bul. Adaya geç.",
    "homeDescription": "ADAGO bir gizli kural oyunu. Kelimeleri dene, ipuçlarından kuralı bul ve adaya geç.",
    "privacyTitle": "ADAGO — Gizlilik politikası",
    "privacyDescription": "ADAGO uygulamasında verilerin nasıl işlendiğini ve haklarınızı öğrenin.",
    "termsTitle": "ADAGO — Kullanım şartları",
    "termsDescription": "ADAGO kullanım şartlarını, adil oyun ve hesap kurallarını okuyun.",
    "supportTitle": "ADAGO — Destek",
    "supportDescription": "ADAGO hakkında sık sorulan sorulara göz atın veya destek ekibine yazın.",
    "account-deletionTitle": "ADAGO — Hesap ve veri silme",
    "account-deletionDescription": "ADAGO hesabınızı ve verilerinizi nasıl silebileceğinizi öğrenin.",
    "cookie-policyTitle": "ADAGO — Çerez politikası",
    "cookie-policyDescription": "ADAGO web sitesinin dil ve tema tercihlerini tarayıcıda nasıl sakladığını öğrenin.",
    "404Title": "ADAGO — Bu ada haritada yok",
    "404Description": "Aradığınız ADAGO sayfası bulunamadı.",
    "solutionEnd": " harfi yoktur.",
    "invalidWord": "Yalnızca harflerden oluşan tek bir kelime yaz.",
    "repeatedWord": "Bu kelimeyi zaten denedin. Başka bir kelime yaz.",
    "wordAccepted": "Ada “{word}” kelimesini kabul etti.",
    "wordRejected": "Ada “{word}” kelimesini geri çevirdi.",
    "correctGuess": "Doğru tahmin! Sessiz Koy’un kuralını buldun.",
    "incorrectGuess": "Bu tahmin tutmadı. Bir kelime daha dene veya başka bir kural seç.",
    "missingEmail": "E-posta adresinizi yazın.",
    "invalidEmail": "Geçerli bir e-posta adresi yazın.",
    "missingMessage": "Mesajınızı yazın.",
    "missingConsent": "Gizlilik Politikası’nı okuduğunuzu onaylayın.",
    "name": "Ad",
    "email": "E-posta",
    "message": "Mesaj"
  },
  "en": {
    "skip": "Skip to content",
    "brandHome": "ADAGO home",
    "navigation": "Main navigation",
    "menu": "Menu",
    "language": "Site language",
    "theme": "Dark theme",
    "play": "Try the mini game",
    "how": "How to play",
    "modes": "Game modes",
    "islands": "Islands",
    "support": "Support",
    "download": "Download",
    "pages": "Pages",
    "legal": "Legal",
    "privacy": "Privacy Policy",
    "terms": "Terms of Use",
    "deletion": "Account Deletion",
    "cookies": "Cookie Policy",
    "footerDescription": "A word and logic game for iOS and Android.",
    "copyright": "© 2026 ADAGO · Emre Yaldız. All rights reserved.",
    "locale": "en_US",
    "alternateLocale": "tr_TR",
    "hiddenRule": "Hidden-rule game",
    "heroFind": "Find the rule.",
    "heroReach": "Reach the island.",
    "heroDescription": "Try a word. The island accepts or rejects it. Put the clues together and find the island’s hidden rule.",
    "explore": "Explore the modes",
    "heroAlt": "A turquoise cove at sunset. Two island residents wave from the shore and a boat.",
    "quietCove": "Quiet Cove",
    "wordAcceptedSample": "lemon",
    "wordRejectedSample": "apple",
    "everyAnswer": "Every answer",
    "isAClue": "is a clue.",
    "tryAWord": "Try a word",
    "tryAWordText": "The island accepts or rejects your word.",
    "lookForPattern": "Look for a pattern",
    "lookForPatternText": "Compare the accepted and rejected words.",
    "guessRule": "Guess the rule",
    "guessRuleText": "Once you spot the pattern, guess the island’s rule.",
    "sampleRound": "Sample round",
    "coveRule": "Quiet Cove’s rule",
    "attemptedWords": "Words tried",
    "accepted": "accepted",
    "rejected": "rejected",
    "wordPrompt": "What word would you try?",
    "wordPlaceholder": "For example, plum",
    "try": "Try",
    "guessPrompt": "What’s the hidden rule?",
    "chooseRule": "Choose a rule",
    "ruleFive": "It has five letters.",
    "ruleEndsN": "It ends in n.",
    "ruleHasM": "It has m and no a.",
    "ruleHasO": "It has o.",
    "guess": "Guess",
    "showRule": "Show the rule",
    "solutionStart": "Accepted words contain",
    "solutionMiddle": "and no",
    "demoNoScript": "JavaScript is required to try words and guess. You can look through the examples and reveal the rule.",
    "howToday": "How will you play today?",
    "systemMode": "System Island",
    "systemModeDescription": "Practice or find the rule before your opponent in a ranked match.",
    "freeMode": "Free Island",
    "freeModeDescription": "Open a room for a friend or join theirs with a room code.",
    "localMode": "Island Resident",
    "localModeDescription": "Play together on one phone and take turns choosing the hidden rule.",
    "dailyMode": "Daily Island",
    "dailyModeDescription": "A new solo puzzle each day. Try words and solve today’s rule.",
    "islandThemes": "Island themes",
    "sixIslands": "Six islands, six landscapes.",
    "islandPicker": "Choose an island landscape",
    "quietCoveAlt": "A cove at sunset, surrounded by palms and turquoise water.",
    "nightArchipelago": "Night Archipelago",
    "nightArchipelagoAlt": "An archipelago under the night lights.",
    "volcanoIsland": "Volcano Island",
    "volcanoIslandAlt": "An island lit by the red glow of its volcano.",
    "iceIsland": "Ice Island",
    "iceIslandAlt": "An island covered in ice and snow.",
    "lostTemple": "Lost Temple",
    "lostTempleAlt": "An ancient temple surrounded by greenery.",
    "inventorCove": "Inventor’s Cove",
    "inventorCoveAlt": "A cove filled with inventions and mechanical details.",
    "downloadDescription": "Coming soon to iOS and Android.",
    "comingSoon": "Coming soon",
    "homeTitle": "ADAGO — Find the rule. Reach the island.",
    "homeDescription": "ADAGO is a hidden-rule game. Try words, use the clues to find the rule and reach the island.",
    "privacyTitle": "ADAGO — Privacy policy",
    "privacyDescription": "Learn how the ADAGO app handles your data and what rights you have.",
    "termsTitle": "ADAGO — Terms of use",
    "termsDescription": "Read ADAGO’s terms of use, including fair play and account rules.",
    "supportTitle": "ADAGO — Support",
    "supportDescription": "Browse frequently asked questions about ADAGO or email the support team.",
    "account-deletionTitle": "ADAGO — Account and data deletion",
    "account-deletionDescription": "Learn how to delete your ADAGO account and data.",
    "cookie-policyTitle": "ADAGO — Cookie policy",
    "cookie-policyDescription": "Learn how the ADAGO website stores your language and theme preferences in your browser.",
    "404Title": "ADAGO — This island isn’t on the map",
    "404Description": "The ADAGO page you were looking for could not be found.",
    "solutionEnd": ".",
    "invalidWord": "Enter a single word using letters only.",
    "repeatedWord": "You’ve already tried that word. Enter a different one.",
    "wordAccepted": "The island accepted “{word}”.",
    "wordRejected": "The island rejected “{word}”.",
    "correctGuess": "Correct! You found Quiet Cove’s rule.",
    "incorrectGuess": "That guess didn’t fit. Try another word or choose a different rule.",
    "missingEmail": "Enter your email address.",
    "invalidEmail": "Enter a valid email address.",
    "missingMessage": "Enter your message.",
    "missingConsent": "Confirm that you’ve read the Privacy Policy.",
    "name": "Name",
    "email": "Email",
    "message": "Message"
  }
};

const adagoLanguage = (() => {
  const root = document.documentElement;
  const key = 'adago-language';
  const attributes = ['alt', 'aria-label', 'content', 'placeholder'];
  const controls = document.querySelectorAll('[data-language]');
  const supported = (language) => language === 'tr' || language === 'en';

  const translate = (message, language = root.lang) => translations[language][message];

  const updateText = (element) => {
    const message = translate(element.dataset.i18n);
    element.textContent = message.replace('{word}', () => element.dataset.word || '');
  };

  const apply = (language) => {
    root.lang = language;
    document.querySelectorAll('[data-i18n]').forEach(updateText);
    attributes.forEach((attribute) => {
      const keyAttribute = 'data-i18n-' + attribute;
      document.querySelectorAll('[' + keyAttribute + ']').forEach((element) => {
        element.setAttribute(attribute, translate(element.getAttribute(keyAttribute)));
      });
    });
    controls.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });
    root.dataset.localized = '';
    try { localStorage.setItem(key, language); } catch {}
  };

  const url = new URL(location.href);
  const requested = url.searchParams.get('lang');
  let stored;
  try { stored = localStorage.getItem(key); } catch {}
  const browserLanguage = navigator.language.toLowerCase().startsWith('tr') ? 'tr' : 'en';
  apply(supported(requested) ? requested : supported(stored) ? stored : browserLanguage);

  controls.forEach((button) => {
    button.addEventListener('click', () => {
      const language = button.dataset.language;
      if (language === root.lang) return;
      apply(language);
      const currentUrl = new URL(location.href);
      if (currentUrl.searchParams.has('lang')) {
        currentUrl.searchParams.set('lang', language);
        try { history.replaceState(history.state, '', currentUrl); } catch {}
      }
    });
  });

  return { translate, updateText };
})();
