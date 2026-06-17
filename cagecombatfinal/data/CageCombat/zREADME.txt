# CageCombat – MMA Dashboard

## Projektbeschreibung

CageCombat ist eine moderne Webanwendung zur Darstellung von MMA-Daten. Die Daten werden über die Octagon API geladen und in einem übersichtlichen Dashboard dargestellt.

Benutzer können:

* MMA Fighter suchen
* Rankings anzeigen
* Divisionen abrufen
* Fighter-Details betrachten
* Nachhaltigkeitsinformationen anzeigen
* Den zuletzt angesehenen Fighter speichern

Die Anwendung wurde mit HTML, CSS und JavaScript entwickelt.

---

## Verwendete Technologien

### HTML

HTML wird verwendet, um die Struktur der Website aufzubauen.

### CSS

CSS sorgt für das Design und die responsive Darstellung auf verschiedenen Geräten.

### JavaScript

JavaScript wird verwendet, um Daten von der API abzurufen und die Inhalte dynamisch anzuzeigen.

### Octagon API

Die Octagon API liefert aktuelle MMA-Daten wie Fighter, Rankings und Divisionen.

API:
https://www.octagon-api.com

---

## Projektstruktur

### index.html

Die Hauptseite des Projekts.

Funktionen:

* Dashboard
* Fighter Suche
* Rankings
* Divisionen
* Nachhaltigkeitsbereich

### about.html

Informationsseite über das Projekt.

Inhalte:

* Projektbeschreibung
* Verwendete Technologien
* API Informationen
* Zuletzt angesehener Fighter

### sustainability.html

Seite zum Thema Nachhaltigkeit.

Inhalte:

* Digitale Datennutzung
* Umweltbezug
* Local Storage Beispiel

---

## Verwendete API-Endpunkte

### GET /fighters

Lädt alle verfügbaren Fighter.

Beispiel:

```javascript
await getData("/fighters");
```

### GET /rankings

Lädt aktuelle Rankings.

Beispiel:

```javascript
await getData("/rankings");
```

### GET /division/:id

Lädt Informationen zu einer Division.

Beispiel:

```javascript
await getData("/division/" + id);
```

---

## Filterfunktion

Die Fighter-Suche verwendet ein Eingabefeld.

Der Benutzer kann einen Namen eingeben und die Liste wird automatisch gefiltert.

Beispiel:

```javascript
fighter.name
.toLowerCase()
.includes(search.toLowerCase())
```

---

## Local Storage

Für die Erfüllung der Aufgabenstellung wird Local Storage verwendet.

### Zuletzt angesehener Fighter

Beim Anklicken eines Fighters wird dessen Name gespeichert.

Beispiel:

```javascript
localStorage.setItem(
    "lastFighter",
    fighter.name
);
```

Auf der About-Seite wird der gespeicherte Fighter wieder angezeigt.

### Nachhaltigkeitszähler

Auf der Nachhaltigkeitsseite wird die Anzahl der digitalen Nutzungen gespeichert.

Beispiel:

```javascript
localStorage.setItem(
    "usageCounter",
    counter
);
```

Dadurch bleiben die Daten auch nach einem Neuladen der Seite erhalten.

---

## Nachhaltigkeit

CageCombat unterstützt die digitale Verwaltung von Informationen.

Durch die Nutzung der API können Rankings, Fighter-Profile und Statistiken digital angezeigt werden. Dadurch wird der Bedarf an Ausdrucken reduziert und Papier eingespart.

Die Nachhaltigkeitsseite zeigt diesen Zusammenhang anhand eines digitalen Nutzungszählers.

---

## Responsive Design

Die Website wurde responsiv umgesetzt.

Folgende Geräte werden unterstützt:

* Desktop
* Tablet
* Smartphone

Die Navigation passt sich automatisch an kleinere Bildschirme an.

---

## Fazit

Mit CageCombat wurde eine moderne MMA-Webanwendung entwickelt, die Daten über eine öffentliche API abruft und übersichtlich darstellt.

Das Projekt erfüllt die Anforderungen der Aufgabenstellung:

* Responsive Design
* Navigation
* Mehrere HTML-Seiten
* API-Anbindung
* Filterfunktion
* Local Storage
* Nachhaltigkeitsbezug
* Modernes Design

---

Entwickler:
Can Mehmet

Klasse:
4BAIF

Projekt:
CageCombat MMA Dashboard
