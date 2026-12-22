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
  },
  {
    slug: "gaming-pc-fuer-anfaenger",
    title: "Gaming-PC für Anfänger: Das brauchst du wirklich",
    seo: "Gaming-PC für Anfänger – was brauche ich wirklich? | OP Systems",
    desc: "Dein erster Gaming-PC: Welche Teile wichtig sind, was du dazu brauchst (Monitor, Maus, Tastatur) und wie viel Geld sinnvoll ist. Einfach erklärt vom PC-Bauer.",
    lead: "Der erste Gaming-PC wirkt kompliziert: Prozessor, Grafikkarte, RAM, SSD. Hier steht in einfachen Worten, worauf es ankommt und was du am Ende wirklich brauchst.",
    sections: [
      ["Die wichtigsten Teile in einem Satz", "Die Grafikkarte macht die Bilder, der Prozessor rechnet die Spiellogik, der Arbeitsspeicher (RAM) hält das Spiel bereit und die SSD speichert Windows und deine Spiele. Für die meisten Spiele ist die Grafikkarte das wichtigste Teil."],
      ["Was du zusätzlich brauchst", "Einen Monitor, eine Maus, eine Tastatur und ein Headset. Ein Monitor mit 144 Hz macht Shooter deutlich flüssiger. Den PC schließt du per LAN-Kabel oder WLAN ans Internet an."],
      ["Wie viel Geld ist sinnvoll?", "Für Fortnite, Valorant und Minecraft reicht ein Einsteiger-PC um 400 €. Für neue Spiele auf hohen Einstellungen solltest du mit 700 bis 900 € rechnen. Teurer lohnt sich erst für WQHD oder Streaming."],
      ["Fertig-PC oder selbst bauen?", "Selbst bauen macht Spaß, kostet aber Zeit, und bei einem Fehler suchst du lange. Ein geprüfter Fertig-PC ist sofort spielbereit, Windows ist installiert und du hast eine Rechnung mit Gewährleistung."],
      ["Später aufrüsten", "Achte auf ein gutes Netzteil und 16 GB RAM. Dann kannst du später einfach eine stärkere Grafikkarte einbauen, statt einen neuen PC zu kaufen."]
    ],
    check: ["Grafikkarte zuerst ansehen", "16 GB RAM, SSD", "Monitor mit 144 Hz für Shooter", "Windows schon installiert", "Rechnung und Gewährleistung"],
    faq: [
      ["Ist ein Gaming-PC schwer einzurichten?", "Nein. Bei OP Systems ist Windows installiert. Du steckst Monitor, Maus, Tastatur und Strom an und kannst loslegen."],
      ["Welcher PC ist für Kinder und Jugendliche gut?", "Für Fortnite, Minecraft und Roblox reicht ein Einsteiger-PC. Er ist günstig und lässt sich später aufrüsten."]
    ],
    cta: "Ein guter Start: {PC_CHEAP}"
  },
  {
    slug: "grafikkarte-rx-580-oder-rtx-3060-ti",
    title: "RX 580, GTX 1660 oder RTX 3060 Ti: Welche Grafikkarte reicht?",
    seo: "RX 580 vs. RTX 3060 Ti – welche Grafikkarte reicht zum Zocken? | OP Systems",
    desc: "RX 580, GTX 1660 oder RTX 3060 Ti im Vergleich: Für welche Spiele reicht welche Grafikkarte, und wann lohnt sich der Aufpreis? Ehrlicher Überblick.",
    lead: "Die Grafikkarte entscheidet am meisten über Preis und Leistung eines Gaming-PCs. Drei beliebte Karten im Vergleich – ohne Fachchinesisch.",
    sections: [
      ["Radeon RX 580 (8 GB)", "Die günstige Einsteigerkarte. Fortnite, Valorant, CS2, Minecraft und Rocket League laufen flüssig in Full HD. Neue Spiele laufen auf niedrigen bis mittleren Einstellungen. Die 8 GB Speicher helfen, dass auch größere Spiele noch starten."],
      ["GeForce GTX 1660 (Super)", "Etwas schneller als die RX 580 und sparsamer. Ebenfalls eine Einsteigerkarte für Full HD, mit etwas mehr Reserven bei neuen Spielen."],
      ["GeForce RTX 3060 Ti (8 GB)", "Eine ganz andere Liga: deutlich schneller als die beiden anderen Karten. Neue Spiele wie Warzone oder GTA V laufen auf hohen Einstellungen in Full HD, auch WQHD ist möglich. Dazu kommen DLSS und Raytracing."],
      ["Wann lohnt sich der Aufpreis?", "Spielst du vor allem Online-Shooter und Minecraft, reicht die günstige Karte. Willst du neue Spiele schön und flüssig spielen oder einen 144-Hz-Monitor ausnutzen, lohnt sich die RTX 3060 Ti."]
    ],
    check: ["Online-Shooter: RX 580 reicht", "Etwas mehr Reserve: GTX 1660", "Neue Spiele hoch: RTX 3060 Ti", "Immer auf 8 GB Speicher achten"],
    faq: [
      ["Ist eine gebrauchte Grafikkarte riskant?", "Nicht, wenn sie geprüft ist. Ich teste jede Karte unter Last, bevor sie verbaut wird."],
      ["Kann ich die Grafikkarte später tauschen?", "Ja, mit einem passenden Netzteil ist das in wenigen Minuten erledigt."]
    ],
    cta: "Beide Klassen im Shop: {PC_CHEAP} oder {PC_MID}"
  },
  {
    slug: "pc-aufruesten-oder-neu-kaufen",
    title: "Alten PC aufrüsten oder neuen Gaming-PC kaufen?",
    seo: "PC aufrüsten oder neuen Gaming-PC kaufen? Entscheidungshilfe | OP Systems",
    desc: "Lohnt sich das Aufrüsten deines alten PCs oder ist ein neuer (gebrauchter) Gaming-PC günstiger? Entscheidungshilfe mit Beispielen vom PC-Bauer aus Delitzsch.",
    lead: "Ein neuer Gaming-PC ist nicht immer nötig. Manchmal reicht eine neue Grafikkarte. Manchmal ist Aufrüsten aber teurer als ein fertiger PC. So findest du es heraus.",
    sections: [
      ["Aufrüsten lohnt sich, wenn …", "dein PC einen Prozessor mit mindestens 6 Kernen hat (zum Beispiel Ryzen 5 2600 oder Intel i5 der 8. Generation), 16 GB RAM, eine SSD und ein ordentliches Netzteil. Dann bringt eine neue Grafikkarte am meisten."],
      ["Neu kaufen lohnt sich, wenn …", "der Prozessor nur 4 Kerne hat, nur 8 GB RAM verbaut sind, Windows auf einer Festplatte läuft oder das Netzteil ein No-Name-Modell ist. Dann musst du fast alles tauschen, und ein fertiger PC ist günstiger."],
      ["Den alten PC verkaufen", "Dein alter PC ist meist noch Geld wert. Der Verkauf senkt den Preis für den neuen PC deutlich."],
      ["Ehrliche Beratung", "Schreib mir, was in deinem PC steckt (Prozessor, Grafikkarte, RAM, Netzteil). Ich sage dir, ob sich Aufrüsten lohnt oder ein anderer PC besser passt."]
    ],
    check: ["6 Kerne oder mehr: Aufrüsten möglich", "Nur 8 GB RAM: eher neu", "Keine SSD: eher neu", "No-Name-Netzteil: eher neu"],
    faq: [
      ["Was bringt am meisten mehr FPS?", "Fast immer die Grafikkarte, solange der Prozessor nicht zu alt ist."],
      ["Rüstest du auch meinen PC auf?", "Aufrüsten biete ich aktuell nicht als Service an. Ich sage dir aber gern, ob es sich lohnt."]
    ],
    cta: "Lieber gleich einen fertigen PC? {PC_MID}"
  },
  {
    slug: "gaming-pc-als-geschenk",
    title: "Gaming-PC als Geschenk: Darauf solltest du achten",
    seo: "Gaming-PC verschenken – Tipps für Eltern & Partner | OP Systems",
    desc: "Du willst einen Gaming-PC verschenken, kennst dich aber nicht aus? So findest du den richtigen PC für Geburtstag oder Weihnachten – mit Rechnung und Widerrufsrecht.",
    lead: "Einen Gaming-PC zu verschenken ist schwierig, wenn man sich mit Technik nicht auskennt. Mit diesen Fragen findest du trotzdem den richtigen.",
    sections: [
      ["Frag, was gespielt wird", "Das ist die wichtigste Frage. Fortnite, Minecraft, Roblox oder Valorant brauchen keinen teuren PC. Bei Warzone, GTA oder neuen Spielen lohnt sich die Mittelklasse."],
      ["Ist ein Monitor da?", "Ein PC braucht Monitor, Maus, Tastatur und Headset. Ist davon nichts vorhanden, plane etwa 150 bis 250 € zusätzlich ein."],
      ["Spielbereit verschenken", "Achte darauf, dass Windows installiert ist. Dann muss der Beschenkte nur noch einstecken und kann sofort spielen."],
      ["Sicherheit beim Kauf", "Kauf bei einem Händler mit Rechnung, Gewährleistung und Widerrufsrecht. Passt etwas nicht, kannst du den PC innerhalb von 14 Tagen zurückgeben."]
    ],
    check: ["Welche Spiele werden gespielt?", "Monitor, Maus, Tastatur vorhanden?", "Windows installiert", "Rechnung und 14 Tage Widerruf"],
    faq: [
      ["Kann ich den PC selbst abholen?", "Ja, kostenlos in Delitzsch bei Leipzig nach Absprache."],
      ["Hilfst du bei der Auswahl?", "Ja. Schreib mir, wer beschenkt wird und was gespielt wird, dann schlage ich dir einen PC vor."]
    ],
    cta: "Beliebt als Geschenk: {PC_CHEAP}"
  }
];
