const translations = {
  en: {
    kicker: "QR Scan Menu",
    tagline: "Fresh burgers, hot pizza, bright cocktails, and quick service.",
    openNow: "Open today",
    tapHint: "Tap a category or search your favorite item.",
    language: "Language",
    search: "Search menu",
    searchPlaceholder: "Search burgers, pizza...",
    highlightFresh: "Freshly prepared",
    highlightFreshText: "Made after you order",
    highlightFamily: "Family friendly",
    highlightFamilyText: "Combos for groups",
    highlightFast: "Quick to choose",
    highlightFastText: "Search and filter instantly",
    menuLabel: "Menu",
    allItems: "All Items",
    itemCount: "{count} items",
    emptyState: "No menu items match your search.",
    footerNote:
      "Prices are shown in ETB. Please ask our team about allergies or special requests.",
    categories: {
      all: "All",
      burgers: "Burgers",
      pizza: "Pizza",
      cocktails: "Cocktails",
      drinks: "Soft Drinks",
      sides: "Sides",
      combos: "Combos",
    },
  },
  am: {
    kicker: "የQR ሜኑ",
    tagline: "ትኩስ በርገር፣ ፒዛ፣ ኮክቴል እና ፈጣን አገልግሎት።",
    openNow: "ዛሬ ክፍት ነን",
    tapHint: "ምድብ ይምረጡ ወይም የሚፈልጉትን ይፈልጉ።",
    language: "ቋንቋ",
    search: "ሜኑ ፈልግ",
    searchPlaceholder: "በርገር፣ ፒዛ ፈልግ...",
    highlightFresh: "ትኩስ ዝግጅት",
    highlightFreshText: "ካዘዙ በኋላ ይዘጋጃል",
    highlightFamily: "ለቤተሰብ ተስማሚ",
    highlightFamilyText: "ለቡድን ኮምቦዎች",
    highlightFast: "በፍጥነት ይምረጡ",
    highlightFastText: "በቀላሉ ፈልገው ያጣሩ",
    menuLabel: "ሜኑ",
    allItems: "ሁሉም እቃዎች",
    itemCount: "{count} እቃዎች",
    emptyState: "ከፍለጋዎ ጋር የሚዛመድ ምግብ የለም።",
    footerNote: "ዋጋዎች በETB ናቸው። ስለ አለርጂ ወይም ልዩ ጥያቄ ቡድናችንን ይጠይቁ።",
    categories: {
      all: "ሁሉም",
      burgers: "በርገር",
      pizza: "ፒዛ",
      cocktails: "ኮክቴል",
      drinks: "ለስላሳ መጠጦች",
      sides: "ተጨማሪ",
      combos: "ኮምቦ",
    },
  },
  om: {
    kicker: "Meenuu QR",
    tagline: "Burger haaraa, pizza ho'aa, cocktail bareedaa fi tajaajila saffisaa.",
    openNow: "Har'a banaadha",
    tapHint: "Gosa filadhu yookaan nyaata jaallattu barbaadi.",
    language: "Afaan",
    search: "Meenuu barbaadi",
    searchPlaceholder: "Burger, pizza barbaadi...",
    highlightFresh: "Haaraa qophaa'a",
    highlightFreshText: "Ajaja booda qophaa'a",
    highlightFamily: "Maatiif mijataa",
    highlightFamilyText: "Combo gareedhaaf",
    highlightFast: "Filannoo saffisaa",
    highlightFastText: "Barbaadi fi calali",
    menuLabel: "Meenuu",
    allItems: "Hunda",
    itemCount: "{count} wantoota",
    emptyState: "Wanti barbaacha kee wajjin wal simu hin jiru.",
    footerNote:
      "Gatiin ETB dha. Waa'ee allergy yookaan gaaffii addaa hojjettoota keenya gaafadhu.",
    categories: {
      all: "Hunda",
      burgers: "Burger",
      pizza: "Pizza",
      cocktails: "Cocktail",
      drinks: "Dhugaatii Lallaafaa",
      sides: "Dabalata",
      combos: "Combo",
    },
  },
  ti: {
    kicker: "QR ሜኑ",
    tagline: "ፍሩይ በርገር፣ ሙቕ ፒዛ፣ ብሩህ ኮክቴልን ቅልጡፍ ኣገልግሎትን።",
    openNow: "ሎሚ ክፉት ኢና",
    tapHint: "ምድብ ምረጹ ወይ ዝፈትውዎ ነገር ድለዩ።",
    language: "ቋንቋ",
    search: "ሜኑ ድለ",
    searchPlaceholder: "በርገር፣ ፒዛ ድለ...",
    highlightFresh: "ፍሩይ ይዳሎ",
    highlightFreshText: "ድሕሪ ትእዛዝኩም ይዳሎ",
    highlightFamily: "ንስድራ ቤት ዝምችእ",
    highlightFamilyText: "ንጉጅለ ኮምቦታት",
    highlightFast: "ቀልጢፍኩም ምረጹ",
    highlightFastText: "ብቐሊሉ ድለዩን ፍለዩን",
    menuLabel: "ሜኑ",
    allItems: "ኩሎም ነገራት",
    itemCount: "{count} ነገራት",
    emptyState: "ምስ ድለያኹም ዝሰማማዕ ኣቕሓ የለን።",
    footerNote: "ዋጋታት ብETB እዮም። ብዛዕባ allergy ወይ ፍሉይ ሕቶ ንሰራሕተኛታትና ሕተቱ።",
    categories: {
      all: "ኩሉ",
      burgers: "በርገር",
      pizza: "ፒዛ",
      cocktails: "ኮክቴል",
      drinks: "ለስላሳ መስተ",
      sides: "ተወሳኺ",
      combos: "ኮምቦ",
    },
  },
};

const menuItems = [
  {
    category: "burgers",
    price: "320 ETB",
    badge: { en: "Popular", am: "ተወዳጅ", om: "Jaallatamaa", ti: "ፍቱው" },
    name: {
      en: "Classic Beef Burger",
      am: "ክላሲክ የበሬ በርገር",
      om: "Burger Foon Loonii",
      ti: "ክላሲክ በርገር ስጋ",
    },
    desc: {
      en: "Beef patty, cheese, lettuce, tomato, onion, and house sauce.",
      am: "የበሬ ስጋ፣ ቺዝ፣ ሰላጣ፣ ቲማቲም፣ ሽንኩርት እና የቤት ሶስ።",
      om: "Foon loonii, cheese, lettuce, tomato, shunkurtii fi soogidda manaa.",
      ti: "ስጋ፣ ቺዝ፣ ሰላጣ፣ ቲማቲም፣ ሽንኩርትን ሶስ ቤትን።",
    },
  },
  {
    category: "burgers",
    price: "360 ETB",
    badge: { en: "Spicy", am: "ቅመም", om: "Mi'aawaa", ti: "ቅመም" },
    name: {
      en: "Fire Chicken Burger",
      am: "ቅመም ዶሮ በርገር",
      om: "Burger Lukkuu Mi'aawaa",
      ti: "ቅመም ደርሆ በርገር",
    },
    desc: {
      en: "Crispy chicken, chili mayo, pickles, slaw, and toasted bun.",
      am: "ክሪስፒ ዶሮ፣ ቺሊ ማዮ፣ ፒክል፣ ሰላጣ እና የተጠበሰ ዳቦ።",
      om: "Lukkuu crispy, chili mayo, pickle, slaw fi daabboo ho'ifame.",
      ti: "ክሪስፒ ደርሆ፣ ቺሊ ማዮ፣ ፒክል፣ ሰላጣን ዝተጠበሰ ባኒን።",
    },
  },
  {
    category: "pizza",
    price: "520 ETB",
    badge: { en: "Best Seller", am: "በብዛት የሚሸጥ", om: "Baay'ee Gurgurama", ti: "ብዙሕ ዝሽየጥ" },
    name: {
      en: "Margherita Pizza",
      am: "ማርጋሪታ ፒዛ",
      om: "Pizza Margherita",
      ti: "ማርጋሪታ ፒዛ",
    },
    desc: {
      en: "Mozzarella, tomato sauce, fresh basil, and olive oil.",
      am: "ሞዛሬላ፣ የቲማቲም ሶስ፣ ባዚል እና ኦሊቭ ዘይት።",
      om: "Mozzarella, soogidda tomato, basil haaraa fi zayitii olive.",
      ti: "ሞዛሬላ፣ ሶስ ቲማቲም፣ ፍሩይ ባዚልን ዘይቲ oliveን።",
    },
  },
  {
    category: "pizza",
    price: "680 ETB",
    badge: { en: "Loaded", am: "ሙሉ", om: "Guutuu", ti: "ሙሉእ" },
    name: {
      en: "House Special Pizza",
      am: "የቤት ልዩ ፒዛ",
      om: "Pizza Addaa Manaa",
      ti: "ፍሉይ ፒዛ ቤት",
    },
    desc: {
      en: "Beef, chicken, peppers, onion, mushrooms, cheese, and house sauce.",
      am: "የበሬ ስጋ፣ ዶሮ፣ ቃሪያ፣ ሽንኩርት፣ እንጉዳይ፣ ቺዝ እና ሶስ።",
      om: "Foon loonii, lukkuu, qullubbii magariisa, shunkurtii, mushroom, cheese fi soogidda.",
      ti: "ስጋ፣ ደርሆ፣ ቃርያ፣ ሽንኩርቲ፣ mushroom፣ ቺዝን ሶስን።",
    },
  },
  {
    category: "cocktails",
    price: "280 ETB",
    badge: { en: "Refreshing", am: "የሚያድስ", om: "Haaromsaa", ti: "ዘሐድስ" },
    name: {
      en: "Mojito",
      am: "ሞሂቶ",
      om: "Mojito",
      ti: "ሞሂቶ",
    },
    desc: {
      en: "Mint, lime, soda, syrup, and a clean citrus finish.",
      am: "ሚንት፣ ላይም፣ ሶዳ፣ ሲሮፕ እና አዲስ የሲትረስ ጣዕም።",
      om: "Mint, lime, soda, syrup fi mi'a citrus qulqulluu.",
      ti: "ሚንት፣ lime፣ soda፣ syrupን ፅሩይ ጣዕሚ citrusን።",
    },
  },
  {
    category: "cocktails",
    price: "300 ETB",
    badge: { en: "Signature", am: "ልዩ", om: "Mallattoo", ti: "ፍሉይ" },
    name: {
      en: "Emrakel Sunset",
      am: "ኤምራኬል ሰንሴት",
      om: "Emrakel Sunset",
      ti: "ኤምራኬል ሰንሴት",
    },
    desc: {
      en: "Orange, pineapple, grenadine, lemon, and sparkling soda.",
      am: "ብርቱካን፣ አናናስ፣ ግሬናዲን፣ ሎሚ እና ሶዳ።",
      om: "Burtukaana, anaanas, grenadine, loomii fi soda.",
      ti: "ብርቱካን፣ ኣናናስ፣ grenadine፣ lemonን sodaን።",
    },
  },
  {
    category: "drinks",
    price: "90 ETB",
    badge: { en: "Cold", am: "ቀዝቃዛ", om: "Qabbanaa'aa", ti: "ዝሑል" },
    name: {
      en: "Soft Drink",
      am: "ለስላሳ መጠጥ",
      om: "Dhugaatii Lallaafaa",
      ti: "ለስላሳ መስተ",
    },
    desc: {
      en: "Coke, Sprite, Fanta, or tonic served chilled.",
      am: "ኮክ፣ ስፕራይት፣ ፋንታ ወይም ቶኒክ በቀዝቃዛ።",
      om: "Coke, Sprite, Fanta yookaan tonic qabbanaa'ee dhiyaata.",
      ti: "Coke፣ Sprite፣ Fanta ወይ tonic ዝሑል ይቐርብ።",
    },
  },
  {
    category: "sides",
    price: "160 ETB",
    badge: { en: "Crispy", am: "ክሪስፒ", om: "Crispy", ti: "ክሪስፒ" },
    name: {
      en: "Loaded Fries",
      am: "ሎድድ ፍራይስ",
      om: "Fries Guutuu",
      ti: "ሎድድ ፍራይስ",
    },
    desc: {
      en: "Golden fries with cheese, herbs, chili, and house dip.",
      am: "ወርቃማ ፍራይስ ከቺዝ፣ ቅጠል፣ ቺሊ እና የቤት ዲፕ ጋር።",
      om: "Fries warqee fakkaatu cheese, herbs, chili fi dip manaa waliin.",
      ti: "ፍራይስ ምስ ቺዝ፣ herbs፣ chiliን dip ቤትን።",
    },
  },
  {
    category: "combos",
    price: "890 ETB",
    badge: { en: "Value", am: "ጥሩ ዋጋ", om: "Gatii Gaarii", ti: "ጽቡቕ ዋጋ" },
    name: {
      en: "Burger Combo for Two",
      am: "ለሁለት የበርገር ኮምቦ",
      om: "Combo Burger Nama Lamaaf",
      ti: "ኮምቦ በርገር ንክልተ",
    },
    desc: {
      en: "Two classic burgers, fries, and two soft drinks.",
      am: "ሁለት ክላሲክ በርገር፣ ፍራይስ እና ሁለት ለስላሳ መጠጦች።",
      om: "Burger lama, fries fi dhugaatii lallaafaa lama.",
      ti: "ክልተ ክላሲክ በርገር፣ friesን ክልተ ለስላሳ መስተን።",
    },
  },
];

const categoryOrder = ["all", "burgers", "pizza", "cocktails", "drinks", "sides", "combos"];

let activeLanguage = "en";
let activeCategory = "all";

const languageSelect = document.querySelector("#languageSelect");
const searchInput = document.querySelector("#searchInput");
const categoryTabs = document.querySelector("#categoryTabs");
const menuGrid = document.querySelector("#menuGrid");
const emptyState = document.querySelector("#emptyState");
const activeCategoryTitle = document.querySelector("#activeCategoryTitle");
const itemCount = document.querySelector("#itemCount");

function textFor(value) {
  if (typeof value === "string") {
    return value;
  }

  return value[activeLanguage] || value.en;
}

function applyStaticTranslations() {
  const dictionary = translations[activeLanguage];
  document.documentElement.lang = activeLanguage;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = dictionary[key] || translations.en[key] || node.textContent;
  });

  searchInput.placeholder = dictionary.searchPlaceholder;
}

function renderCategories() {
  const labels = translations[activeLanguage].categories;
  categoryTabs.innerHTML = "";

  categoryOrder.forEach((category) => {
    const button = document.createElement("button");
    button.className = "tab-button";
    button.type = "button";
    button.textContent = labels[category];
    button.setAttribute("aria-pressed", String(activeCategory === category));
    button.addEventListener("click", () => {
      activeCategory = category;
      render();
    });
    categoryTabs.appendChild(button);
  });
}

function getVisibleItems() {
  const query = searchInput.value.trim().toLocaleLowerCase();

  return menuItems.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const searchable = `${textFor(item.name)} ${textFor(item.desc)} ${translations[activeLanguage].categories[item.category]}`;
    const matchesSearch = searchable.toLocaleLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
}

function renderMenuItems() {
  const visibleItems = getVisibleItems();
  const labels = translations[activeLanguage].categories;

  menuGrid.innerHTML = "";
  emptyState.hidden = visibleItems.length > 0;
  itemCount.textContent = translations[activeLanguage].itemCount.replace("{count}", visibleItems.length);
  activeCategoryTitle.textContent =
    activeCategory === "all" ? translations[activeLanguage].allItems : labels[activeCategory];

  visibleItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "menu-card";
    card.innerHTML = `
      <div class="card-accent"></div>
      <div class="card-body">
        <div class="card-top">
          <h3>${textFor(item.name)}</h3>
          <span class="price">${item.price}</span>
        </div>
        <p class="description">${textFor(item.desc)}</p>
        <div class="card-bottom">
          <span class="badge">${textFor(item.badge)}</span>
          <span class="category-name">${labels[item.category]}</span>
        </div>
      </div>
    `;
    menuGrid.appendChild(card);
  });
}

function render() {
  applyStaticTranslations();
  renderCategories();
  renderMenuItems();
}

languageSelect.addEventListener("change", (event) => {
  activeLanguage = event.target.value;
  render();
});

searchInput.addEventListener("input", renderMenuItems);

render();
