---
title: Datenschutzerklärung
description: Datenschutzerklärung für Nentaf.
slug: privacy
sections:
  - type: legal_page
    lastUpdated: November 2026
---
## Welche Daten wir erheben

Wenn du die Cloud-Version nutzt, speichern wir die Finanzdaten, die du eingibst (Transaktionen, Budgets, Kontonamen), sowie deine E-Mail-Adresse zur Anmeldung. Selbst gehostete Instanzen übermitteln uns keine Daten.

## Betreiber

SAMO DANNI EOOD (USt-IdNr. BG207395566) betreibt die gehostete Version von Nentaf. Kirill Markin hat Nentaf entwickelt. Seine persönliche Website [kirill-markin.com](https://kirill-markin.com/) gehört zum selben Produktumfeld.

Diese Erklärung gilt für die Website, App, API und den über das Internet erreichbaren MCP-Dienst, die wir betreiben. Selbst gehostete Instanzen bleiben unter der Kontrolle ihrer jeweiligen Betreiber.

## Wie wir deine Daten verwenden

Wir verwenden deine Finanzdaten ausschließlich, um den Dienst bereitzustellen. Wir verkaufen sie nicht und nutzen sie nicht für Werbung. Wir geben sie nur auf deine Anweisung an einen Drittanbieter-Client weiter, etwa wenn du eine MCP-Verbindung autorisierst. Postgres trennt die Daten der Arbeitsbereiche durch Zugriffsschutz auf Zeilenebene.

## MCP und KI-Clients von Drittanbietern

Wenn du einen KI-Client mit dem gehosteten MCP-Dienst verbindest, verarbeitet Nentaf die OAuth-Autorisierungsanfrage, das angeforderte Tool und dessen Argumente, den ausgewählten Arbeitsbereich und die Finanzdaten, die für die Leseanfrage oder die genehmigte Änderung erforderlich sind. Änderungen über MCP werden in demselben Finanzdatenbestand gespeichert wie Änderungen über die Web-App.

Der Dienst speichert den Namen und die Weiterleitungs-URLs des registrierten Clients, Metadaten zur Verbindung und zu den Berechtigungen, die Zeitpunkte von Erstellung, Aktivität und Widerruf sowie Einweg-Hashes der OAuth-Autorisierungscodes sowie der Zugriffs- und Refresh-Tokens. Die OAuth-Tokens im Klartext speichern wir nicht. Der MCP-Dienst speichert die Unterhaltung des KI-Clients nicht als Chat in Nentaf. Er empfängt die einzelnen Tool-Anfragen und gibt jeweils das angeforderte Ergebnis zurück.

Der KI-Client stammt von einem eigenständigen Drittanbieter. Dieser kann Prompts, Tool-Argumente und zurückgegebene Finanzdaten nach seinen eigenen Nutzungsbedingungen und seiner eigenen Datenschutzerklärung verarbeiten oder aufbewahren. Prüfe die Datenschutzerklärung des Anbieters, bevor du den Client verbindest. Unter **Einstellungen > Zugriff für Agenten und Programme** kannst du eine MCP-Verbindung jederzeit widerrufen. Im Abschnitt „Daten löschen“ weiter unten erfährst du, wie du die Löschung deines Benutzerkontos beim gehosteten Dienst beantragst.

## Datenspeicherung

Die Cloud-Daten liegen in AWS RDS (Postgres) in der Region eu-central-1. Wir sichern sie täglich automatisch. Wir verschlüsseln die Daten bei der Speicherung und bei der Übertragung.

## Cookies

Zur Anmeldung verwenden wir ein `session`-Cookie (HttpOnly, Secure, SameSite=Lax). Wir verwenden keine Tracking-Cookies und keine Analysedienste von Drittanbietern. Für unsere eigene Website-Analyse speichern wir deine Einstellungen im lokalen Speicher des Browsers und, wenn es erlaubt ist, auch ein Besucher-ID-Token.

## Website-Analyse

Wir nutzen auf nentaf.com unsere eigene Website-Analyse, um zu verstehen, wie Menschen auf die Website gelangen und sie nutzen. Damit verbessern wir die Seiten und die Navigation.

Wenn die Website-Analyse in deinem Browser aktiviert ist, erfassen wir Aufrufe ausgewählter öffentlicher Seiten, ein Signal, dass eine Seite insgesamt mindestens 10 Sekunden lang sichtbar war und du mit ihr interagiert hast, und Klicks auf ausgewählte Links, etwa den Link zum Öffnen der App. Jedes Ereignis enthält den Zeitpunkt und eine festgelegte Seiten-ID. Bei Klicks kommt eine festgelegte Link-ID dazu. Bei Seitenaufrufen erfassen wir außerdem die Sprache der Seite, den allgemeinen Gerätetyp und, wie du auf die Seite gelangt bist, etwa über eine Suche. Wenn wir die verweisende Website anhand einer festen Liste erkennen, erfassen wir auch ihren Namen.

Analyseanfragen enthalten keine Anmelde-Cookies, Aktivitäten in der Nentaf-App, Kontodaten, Finanzdaten, Texteingaben, vollständigen URLs, auch nicht die der verweisenden Seiten, oder URL-Parameter.

Wenn die Website-Analyse aktiv ist, schätzen wir das Land deiner Verbindung, um zu entscheiden, ob wir deine Einwilligung einholen. Im Europäischen Wirtschaftsraum (EWR), im Vereinigten Königreich, auf Åland, in Französisch-Guayana, auf Guadeloupe und Martinique, im französischen Teil von Saint-Martin sowie auf Réunion und Mayotte verwenden wir eine dauerhafte Besucher-ID nur mit deiner Einwilligung. Das gilt auch, wenn wir das Land nicht ermitteln können. In diesen Fällen zeigen wir dir ein Einwilligungsbanner, sofern du noch keine Auswahl getroffen hast. In anderen Ländern, die wir ermitteln können, vergeben wir automatisch eine eigene Besucher-ID, wenn deine Analyse-Einstellungen das zulassen und du die ID nicht abgelehnt hast.

Die ID wird zufällig erzeugt und hilft uns, wiederkehrende Besuche aus demselben Browser zu erkennen. Das zugehörige Token speichern wir im lokalen Speicher des Browsers (`localStorage`). Jedes Token ist 90 Tage gültig. Manche Interaktionen und Klicks können wir dem zugehörigen Seitenaufruf zuordnen.

Bei Ereignissen ohne dauerhafte Besucher-ID können wir ein temporäres Pseudonym aus der IP-Adresse der Verbindung und der Browserkennung (User-Agent) ableiten. Dafür muss uns die IP-Adresse aus einer vertrauenswürdigen Quelle vorliegen und beide Angaben müssen nutzbar sein. Das gilt auch, solange du dich noch entscheidest oder wenn du die ID abgelehnt hast. Mit dem Pseudonym lässt sich Aktivität nur innerhalb desselben Kalendertags nach UTC verknüpfen. Für jeden Tag verwenden wir einen neuen zufälligen Schlüssel und löschen ihn kurz nach Tagesende. Danach lässt sich das Pseudonym für diesen Tag aus IP-Adresse und Browserkennung nicht mehr erzeugen. Bereits an diesem Tag erfasste Ereignisse können dasselbe Pseudonym behalten. Die ursprüngliche IP-Adresse und Browserkennung speichern wir in der Website-Analyse nicht.

Du kannst die ID im Banner ablehnen. Um die Einwilligung zu widerrufen und ein gespeichertes Token zu entfernen, schalte **Besucher-ID erlauben** unter **Analyse-Einstellungen** am Ende dieser Seite oder in der Fußzeile aus. Um alle Analyseanfragen aus diesem Browser zu stoppen, schalte **Website-Analyse** aus. Ein weiterhin zulässiges Token bleibt dabei im lokalen Speicher. Nach Ablauf kann es nicht mehr verwendet werden. Deine Auswahl wird in diesem Browser gespeichert. Erkennen wir Global Privacy Control (GPC) oder Do Not Track (DNT), stoppen wir die Analyseanfragen, entfernen das gespeicherte Token und löschen eine frühere Einwilligung. Eine frühere Ablehnung bleibt gespeichert.

Einzelne Ereignisdatensätze in der aktiven Analysedatenbank können nach 90 Tagen gelöscht werden. Die Bereinigung ist alle fünf Minuten vorgesehen. Erfolgreiche Läufe löschen die dafür infrage kommenden Datensätze in Gruppen. Für die verschlüsselte Verarbeitungswarteschlange ist eine Aufbewahrung von einem Tag eingestellt, für die verschlüsselte Warteschlange für fehlgeschlagene Nachrichten sind es drei Tage. RDS-Sicherungen werden sieben Tage aufbewahrt, tägliche Kopien in AWS Backup 35 Tage.

Bei Fragen oder Anfragen zur Website-Analyse wende dich an den [Support](/de/support/). Das unten beschriebene Verfahren zur Kontolöschung in der App betrifft die Daten des gehosteten Kontos.

## Daten löschen

Du kannst in den Einstellungen der App die Löschung deines Benutzerkontos beim gehosteten Dienst beantragen. Wenn wir den Antrag annehmen, entfernen wir dein Benutzerkonto und deine privaten Datensätze aus der produktiven Datenbank und löschen die Arbeitsbereiche, in denen du das einzige Mitglied bist. Deine Anmeldeidentität und gespeicherte Chatdateien löschen wir nach Annahme des Antrags separat.

In gemeinsam genutzten Arbeitsbereichen bleiben die Finanzdaten und öffentlichen Links erhalten, und andere Mitglieder behalten ihren Zugriff. Wenn du das einzige Mitglied eines Arbeitsbereichs bist und dieser private Daten eines anderen Benutzerkontos oder Einstellungen für die monatliche Freigabe enthält, die weiterhin einem anderen Benutzerkonto zugeordnet sind, auch wenn die Freigabe deaktiviert ist, wende dich an den Support, damit er deinen Löschantrag prüft.

Regelmäßige Datenbanksicherungen können Kopien bis zu 35 Tage lang enthalten. Für andere Sicherungen, Dienst- und Auditprotokolle sowie Kopien bei Drittanbietern gelten eigene Aufbewahrungsfristen. Bei selbst gehosteten Instanzen kontrollierst du die Datenbank direkt.

## Open Source

Der gesamte Quellcode ist offen. Du kannst genau prüfen, was die App mit deinen Daten macht.
