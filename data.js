/* OP Systems – alle Shop-Daten an einer Stelle.
   Nach Änderungen: node build.mjs ausführen (erzeugt alle Seiten neu). */
window.OP = {
  site: "https://opsystems.eu",
  paypalClientId: "BAARKVFGhA96_kGiyVhGUeqIAh_I_MU8hb53uaf4c6O0efBeuOmIJ-I3gpwLjLtdL8rZdapmyjPLMmZ6Wg",               // Live-Client-ID von developer.paypal.com (leer = Bestellung per E-Mail)
  paypalMe: "",                       // nur Notlösung, falls der PayPal-Button nicht lädt
  mail: "opsystems.pc@gmail.com",
  instagram: "https://www.instagram.com/op_systems_/",
  tiktok: "https://www.tiktok.com/@opsystems_",
  freeFrom: 25, ship: 3.99,           // Zubehör: ab 25 € kostenlos, sonst 3,99 €
  shipPC: 14.90,                      // Versand pro PC

  colors: [
    {n:"Weiß", c:"#f4f3ef"}, {n:"Schwarz", c:"#1d1d1f"}, {n:"Rot", c:"#c62a2f"}, {n:"Rosa", c:"#f1a9c0"},
    {n:"Beige", c:"#d8c4a2"}, {n:"Braun", c:"#74503a"}, {n:"Grün", c:"#3f8a4e"}
  ],
  stockColor: "Weiß",                 // diese Farbe liegt fertig auf Lager

  /* Zubehör */
  items: [
    {id:"kissen-ps5", slug:"ps5-controller-halterung", name:"Controller-Kissen PS5", price:14.90,
     seo:"PS5 Controller-Halterung im Kissen-Look",
     meta:"Controller-Halterung für den PS5 DualSense im Kissen-Look, 3D-gedruckt in Delitzsch. 7 Farben, 14,90 €, Versand ab 25 € kostenlos.",
     d:"Die Mulde ist auf den PS5 DualSense abgestimmt.",
     long:["Dein DualSense liegt hier wie auf einem echten Kissen. Die Halterung sieht aus wie weicher Stoff, ist aber fester Kunststoff aus dem 3D-Drucker. Die Mulde in der Mitte hält den Controller sicher.",
           "Auf dem Schreibtisch, neben dem Fernseher oder im Regal: Dein Controller hat einen festen Platz und liegt nicht mehr irgendwo herum."],
     bullets:["Für den PS5 DualSense Controller","PLA, 3D-gedruckt in Delitzsch","In 7 Farben erhältlich","Lieferumfang: nur das Kissen, ohne Controller"],
     imgs:["ps5","ps5-3","ps5-2","ps5-4","ps5-5"]},
    {id:"kissen-xbox", slug:"xbox-controller-halterung", name:"Controller-Kissen Xbox", price:14.90,
     seo:"Xbox Controller-Halterung im Kissen-Look",
     meta:"Controller-Halterung für Xbox im Kissen-Look, getestet mit dem Xbox Elite Series 2. 3D-gedruckt in Delitzsch, 7 Farben, 14,90 €.",
     d:"Getestet mit dem Xbox Elite Series 2.",
     long:["Die Halterung für deinen Xbox-Controller sieht aus wie ein zerknautschtes Kissen und ist fester Kunststoff aus dem 3D-Drucker. Getestet habe ich sie mit dem Xbox Elite Controller Series 2 ohne Paddles.",
           "So hat dein Controller einen festen Platz im Setup und wird zum Hingucker auf dem Schreibtisch."],
     bullets:["Getestet mit dem Xbox Elite Series 2 (ohne Paddles)","PLA, 3D-gedruckt in Delitzsch","In 7 Farben erhältlich","Lieferumfang: nur das Kissen, ohne Controller"],
     imgs:["xbox","xbox-2","xbox-3"]},
    {id:"airpods", slug:"airpods-staender", name:"AirPods-Kissen", price:9.90,
     seo:"AirPods Pro Ständer im Kissen-Look",
     meta:"Ständer für das AirPods-Pro-Ladecase im Kissen-Look, 3D-gedruckt in Delitzsch. 7 Farben, 9,90 €, Versand ab 25 € kostenlos.",
     d:"Ein kleines Sofa für dein AirPods-Pro-Ladecase.",
     long:["Dein AirPods-Ladecase bekommt ein eigenes kleines Sofa. Der Ständer sieht weich aus, ist aber fester Kunststoff aus dem 3D-Drucker, und das Case liegt sicher in der Mulde.",
           "Klein genug für jeden Nachttisch und jeden Schreibtisch, und ein schönes Geschenk für alle mit AirPods."],
     bullets:["Für das Ladecase der AirPods Pro","PLA, 3D-gedruckt in Delitzsch","In 7 Farben erhältlich","Lieferumfang: nur das Kissen, ohne AirPods"],
     imgs:["airpods","airpods-4","airpods-2"]}
  ],

  /* Gaming-PCs
     tier: Einsteiger | Mittelklasse | Pro
     status: da (kaufbar) | bald (im Bau) | weg (verkauft)
     imgs: Bildnamen aus /img ohne .jpg, z. B. ["pc1","pc1-seite"]; leer lassen bis Fotos da sind
     fps: nur selbst gemessene Werte, z. B. [{g:"Fortnite",v:144}] */
  pcs: [
    {id:"pc-3060ti-3800x-weiss", slug:"rtx-3060-ti-ryzen-7-3800x-weiss", tier:"Mittelklasse", cond:"Refurbished", status:"da", price:849, glow:"#bf5af2",
     name:"RTX 3060 Ti | Ryzen 7 3800X | 16 GB RGB", chips:["Ryzen 7 3800X","RTX 3060 Ti","16 GB RGB","500 GB SSD"],
     cpu:"AMD Ryzen 7 3800X, 8 Kerne / 16 Threads, AMD Wraith Prism RGB-Kühler", gpu:"KFA2 GeForce RTX 3060 Ti 1-Click OC, 8 GB", ram:"16 GB DDR4-3200 Corsair Vengeance RGB Pro (2×8 GB)",
     ssd:"500 GB SSD Samsung 850 EVO", board:"ASUS Prime B550M-A WiFi II", psu:"Gigabyte P650SS, 650 W, 80+ Silver", caseTxt:"Montech HS02, weiß, Panorama-Glas, 5 ARGB-Lüfter",
     sys:"Windows 11 installiert", extras:"WLAN, Bluetooth, ARGB-Beleuchtung", imgs:["pc1-1","pc1-2","pc1-3","pc1-4"], fps:[]},
    {id:"pc-rx580-3600-schwarz", slug:"rx-580-ryzen-5-3600", tier:"Einsteiger", cond:"Refurbished", status:"da", price:399, glow:"#ff453a",
     name:"RX 580 | Ryzen 5 3600 | 16 GB", chips:["Ryzen 5 3600","RX 580 8 GB","16 GB","256 GB NVMe"],
     cpu:"AMD Ryzen 5 3600, 6 Kerne / 12 Threads, AMD Wraith Stealth Kühler", gpu:"PowerColor Red Devil Radeon RX 580, 8 GB", ram:"16 GB DDR4 (2×8 GB)",
     ssd:"256 GB NVMe SSD WD SN730", board:"ASRock A520M-HVS", psu:"be quiet! Straight Power E9, 450 W, 80+ Gold", caseTxt:"Aerocool Hive, schwarz, Glasseitenteil (Gehäuse neu, Schutzfolie noch drauf)",
     sys:"Windows 11 installiert", extras:"Markennetzteil von be quiet!", imgs:["pc2-1","pc2-2","pc2-3","pc2-4","pc2-5","pc2-6"], fps:[]}
  ]
};
