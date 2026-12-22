// Ratgeber-Seiten für opsystems.eu – Inhalte. build.mjs erzeugt daraus /ratgeber/…
// {PC_CHEAP} und {PC_MID} werden beim Bauen durch Links auf aktuelle PCs ersetzt.
export default [
  {
    slug: "gebrauchten-gaming-pc-kaufen",
    title: "Gebrauchten Gaming-PC kaufen: Darauf musst du achten",
    seo: "Gebrauchten Gaming-PC kaufen – Checkliste & Tipps | OP Systems",
    desc: "Worauf du beim Kauf eines gebrauchten Gaming-PCs achten solltest: Grafikkarte, Netzteil, Temperaturen, Rechnung und Gewährleistung. Checkliste vom PC-Bauer aus Delitzsch.",
    lead: "Ein gebrauchter Gaming-PC spart viel Geld – wenn er sauber aufgebaut ist. Diese Punkte prüfe ich bei jedem PC, bevor er verkauft wird. Prüf sie auch, wenn du woanders kaufst.",
    sections: [
      ["Die Grafikkarte zuerst", "Sie entscheidet am meisten darüber, wie flüssig deine Spiele laufen. Frag nach dem genauen Modell und dem Speicher, zum Beispiel „RTX 3060 Ti, 8 GB“. Ein Name wie „Gaming-Grafikkarte“ reicht nicht. Lass dir zeigen, dass sie unter Last stabil läuft und die Lüfter nicht rattern."],
      ["Netzteil nicht vergessen", "Ein billiges No-Name-Netzteil ist das häufigste Risiko bei günstigen PCs. Achte auf eine bekannte Marke (be quiet!, Corsair, Gigabyte, Seasonic …) und genug Leistung für die Grafikkarte, meist 450 bis 650 Watt."],
      ["Temperaturen und Lautstärke", "Ein guter PC bleibt beim Spielen kühl und leise. Verstaubte Lüfter, ausgetrocknete Wärmeleitpaste oder zu wenig Gehäuselüfter machen ihn laut und langsam. Frag, ob der PC gereinigt und mit einem Stresstest geprüft wurde."],
      ["SSD statt Festplatte", "Windows und Spiele sollten auf einer SSD liegen, am besten NVMe. 500 GB sind ein guter Start, 256 GB reichen für ein paar Spiele."],
      ["Rechnung und Gewährleistung", "Von Privat bekommst du meist keine Gewährleistung. Bei einem Gewerbe hast du eine Rechnung, 12 Monate Gewährleistung auf gebrauchte Ware und beim Online-Kauf 14 Tage Widerrufsrecht. Das ist der größte Unterschied zum reinen Privatkauf."],
      ["Ehrliche Beschreibung", "Jedes verbaute Teil sollte mit Modell genannt sein: Prozessor, Grafikkarte, Arbeitsspeicher, SSD, Mainboard, Netzteil, Gehäuse. Fehlt das Netzteil in der Liste, frag nach."]
    ],
    check: ["Genaues Modell von Grafikkarte und Prozessor", "Netzteil von einer bekannten Marke", "Gereinigt und mit Stresstest geprüft", "SSD für Windows und Spiele", "Rechnung und Gewährleistung", "Windows installiert und aktiviert"],
    faq: [
      ["Lohnt sich ein gebrauchter Gaming-PC?", "Ja, wenn die Teile geprüft sind. Für das gleiche Geld bekommst du oft deutlich mehr Leistung als bei einem neuen Fertig-PC."],
      ["Was heißt refurbished?", "Der PC ist aus geprüften gebrauchten und teilweise neuen Teilen aufgebaut, gereinigt und getestet. Bei OP Systems steht bei jedem PC genau, was verbaut ist."]
    ],
    cta: "Alle meine PCs sind gereinigt, mit Stresstest geprüft und kommen mit Rechnung."
  },
  {
    slug: "gaming-pc-unter-500-euro",
    title: "Gaming-PC unter 500 €: Was bekommst du dafür?",
    seo: "Gaming-PC unter 500 € – was geht wirklich? | OP Systems",
    desc: "Welche Spiele laufen mit einem Gaming-PC unter 500 Euro? Welche Teile sind sinnvoll und wann lohnt sich ein gebrauchter PC? Ehrlicher Überblick aus Delitzsch bei Leipzig.",
    lead: "Für unter 500 € bekommst du keinen High-End-PC – aber einen, mit dem du die beliebten Online-Spiele flüssig in Full HD spielst. Entscheidend ist, wo gespart wird.",
    sections: [
      ["Was realistisch drin ist", "In dieser Preisklasse sind gebrauchte Teile der Schlüssel. Ein 6-Kern-Prozessor wie der Ryzen 5 3600, eine Grafikkarte mit 8 GB Speicher wie die Radeon RX 580 und 16 GB Arbeitsspeicher sind eine solide Kombination für Full HD."],
      ["Welche Spiele laufen gut", "Fortnite, Valorant, CS2, Minecraft, Rocket League oder League of Legends laufen auf so einem PC flüssig in Full HD. Neue, sehr anspruchsvolle Spiele laufen auch, dann aber mit niedrigeren Einstellungen."],
      ["Wo du nicht sparen solltest", "Beim Netzteil und beim Arbeitsspeicher. 8 GB RAM sind heute zu wenig, 16 GB sollten es sein. Ein billiges Netzteil kann im schlimmsten Fall andere Teile beschädigen."],
      ["Aufrüsten später", "Ein guter Einsteiger-PC lässt sich später aufrüsten. Mit einem soliden Netzteil und einem aktuellen Mainboard kannst du in ein, zwei Jahren einfach eine stärkere Grafikkarte einbauen."]
    ],
    check: ["6-Kern-Prozessor (z. B. Ryzen 5 3600)", "Grafikkarte mit 8 GB Speicher", "16 GB Arbeitsspeicher", "SSD statt Festplatte", "Markennetzteil"],
    faq: [
      ["Reichen 500 € für einen Gaming-PC?", "Für Online-Spiele in Full HD ja, wenn du gebraucht oder refurbished kaufst."],
      ["Ist ein Gaming-PC besser als eine Konsole?", "Ein PC kostet am Anfang etwas mehr, aber du kannst ihn aufrüsten, Spiele sind oft günstiger und du zahlst nichts fürs Online-Spielen."]
    ],
    cta: "Aktuell im Shop: {PC_CHEAP}"
  },
  {
    slug: "gaming-pc-fuer-fortnite",
    title: "Welcher Gaming-PC für Fortnite, Warzone & Co.?",
    seo: "Gaming-PC für Fortnite & Warzone – welche Hardware? | OP Systems",
    desc: "Welchen PC brauchst du für Fortnite, Valorant, CS2 oder Warzone? Welche Grafikkarte und welcher Prozessor passen, und wie viel musst du ausgeben? Überblick vom PC-Bauer.",
    lead: "Die meisten spielen Fortnite, Valorant oder CS2. Dafür brauchst du keinen teuren High-End-PC. Hier siehst du, welche Klasse für welche Spiele reicht.",
    sections: [
      ["Fortnite, Valorant, CS2, Minecraft", "Diese Spiele sind auf viele Bilder pro Sekunde ausgelegt und laufen schon auf Einsteiger-PCs gut. Ein Ryzen 5 mit einer RX 580 oder GTX 1660 reicht für flüssiges Spielen in Full HD."],
      ["Warzone, GTA V, EA FC, Apex Legends", "Hier lohnt sich die Mittelklasse: ein 8-Kern-Prozessor wie der Ryzen 7 3800X und eine Grafikkarte wie die RTX 3060 Ti. Damit laufen auch hohe Einstellungen flüssig in Full HD."],
      ["Streaming und WQHD", "Willst du nebenbei streamen oder auf einem WQHD-Monitor spielen, brauchst du mehr Reserven bei Grafikkarte und Prozessor. Dann ist die Pro-Klasse sinnvoll."],
      ["Der Monitor zählt mit", "Ein 144-Hz-Monitor bringt bei Shootern mehr als jede andere Aufrüstung, wenn der PC genug Bilder liefert. Bei 60 Hz siehst du von 200 FPS nichts."]
    ],
    check: ["Online-Shooter: Einsteiger reicht", "Neue Spiele hoch: Mittelklasse", "Streaming / WQHD: Pro", "Monitor mit 144 Hz für Shooter"],
    faq: [
      ["Welche Grafikkarte für Fortnite?", "Für Full HD reicht schon eine RX 580 oder GTX 1660. Mit einer RTX 3060 Ti hast du viele Reserven, auch für andere Spiele."],
      ["Brauche ich 32 GB RAM?", "Fürs Spielen reichen 16 GB. 32 GB lohnen sich erst bei Streaming oder Videobearbeitung."]
    ],
    cta: "Passende PCs: {PC_CHEAP} oder {PC_MID}"
  },
  {
    slug: "gaming-pc-leipzig",
    title: "Gaming-PC kaufen in Leipzig und Umgebung",
    seo: "Gaming-PC kaufen in Leipzig – geprüft, Abholung möglich | OP Systems",
    desc: "Gaming-PC in Leipzig, Halle oder Delitzsch kaufen: refurbished, einzeln getestet, mit Rechnung. Abholung in Delitzsch kostenlos, sonst Versand deutschlandweit.",
    lead: "OP Systems sitzt in Delitzsch, rund 20 Minuten nördlich von Leipzig. Jeden PC baue und teste ich selbst. Aus Leipzig, Halle und der Umgebung kannst du deinen PC kostenlos abholen.",
    sections: [
      ["Abholen statt warten", "Wohnst du in Leipzig, Halle, Bitterfeld-Wolfen, Eilenburg, Schkeuditz oder Delitzsch, holst du deinen PC nach Terminabsprache einfach ab. Das spart die Versandkosten und du hast ihn am selben Tag."],
      ["Kein Lager, kein Fließband", "Jeder PC ist ein Einzelstück. Ich prüfe jedes Teil, verlege die Kabel ordentlich und mache einen Stresstest, bevor der PC verkauft wird."],
      ["Mit Rechnung und Gewährleistung", "OP Systems ist ein angemeldetes Gewerbe. Du bekommst eine Rechnung und 12 Monate Gewährleistung. Bei Fragen schreibst du mir direkt, ohne Hotline."],
      ["Versand in ganz Deutschland", "Wohnst du weiter weg, kommt dein PC sicher verpackt per Paket für 14,90 €, meist in 1–3 Werktagen nach Zahlungseingang."]
    ],
    check: ["Kostenlose Abholung in Delitzsch", "Jeder PC einzeln getestet", "Rechnung und 12 Monate Gewährleistung", "Bezahlung mit PayPal-Käuferschutz"],
    faq: [
      ["Wo kann ich den PC abholen?", "In 04509 Delitzsch nach Terminabsprache per E-Mail."],
      ["Baust du auch PCs auf Wunsch?", "Schreib mir, was du spielen willst und welches Budget du hast. Dann sage ich dir, welcher PC passt."]
    ],
    cta: "Aktuelle PCs: {PC_CHEAP} und {PC_MID}"
  }
];
