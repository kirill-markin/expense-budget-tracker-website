---
title: Polityka prywatności
description: Polityka prywatności Nentaf.
slug: privacy
sections:
  - type: legal_page
    lastUpdated: listopad 2026
---
## Jakie dane zbieramy

Gdy korzystasz z wersji w chmurze, przechowujemy wprowadzone przez Ciebie dane finansowe (transakcje, budżety i nazwy kont) oraz adres e-mail potrzebny do logowania. Instancje uruchomione na własnym serwerze nie przesyłają nam żadnych danych.

## Operator

Operatorem usługi Nentaf w chmurze jest SAMO DANNI EOOD (VAT: BG207395566). Nentaf stworzył Kirill Markin. [kirill-markin.com](https://kirill-markin.com/) to jego osobista strona związana z projektem Nentaf i powiązanymi narzędziami.

Ta polityka dotyczy obsługiwanej przez nas witryny, aplikacji w chmurze, API i zdalnej usługi MCP. Instancje uruchomione samodzielnie pozostają pod kontrolą swoich operatorów.

## Jak korzystamy z Twoich danych

Danych finansowych używamy wyłącznie do świadczenia usługi. Nie sprzedajemy ich ani nie używamy w celach reklamowych. Udostępniamy je aplikacji klienckiej innego dostawcy wyłącznie na Twoje polecenie, na przykład gdy zezwalasz na połączenie przez MCP. Każdy obszar roboczy jest izolowany dzięki zabezpieczeniom na poziomie wierszy w Postgres.

## MCP i klienci AI innych dostawców

Gdy połączysz klienta AI z hostowaną usługą MCP, Nentaf przetwarza żądanie autoryzacji OAuth, wybrane narzędzie i jego argumenty, wybrany obszar roboczy oraz dane finansowe niezbędne do obsługi odczytu lub wprowadzenia zatwierdzonej zmiany. Zmiany z MCP trafiają do tego samego zbioru danych finansowych w chmurze co zmiany wprowadzone w aplikacji.

Usługa przechowuje nazwę i adresy przekierowań zarejestrowanego klienta, metadane połączenia i zakresów uprawnień, znaczniki czasu utworzenia, aktywności i cofnięcia dostępu oraz jednokierunkowe skróty kodów autoryzacji OAuth, tokenów dostępu i tokenów odświeżania. Nie przechowuje tokenów OAuth w oryginalnej postaci. Usługa MCP odbiera poszczególne wywołania narzędzi i zwraca żądane wyniki. Rozmowy prowadzone w kliencie AI nie są zapisywane jako rozmowy w Nentaf.

Za klienta AI odpowiada niezależny dostawca, który może przetwarzać lub przechowywać polecenia, argumenty narzędzi i zwrócone dane finansowe zgodnie z własnym regulaminem i polityką prywatności. Przed połączeniem sprawdź politykę prywatności dostawcy. Połączenie MCP możesz unieważnić w dowolnym momencie w sekcji **Ustawienia > Dostęp dla agentów i programów**. W sekcji „Usuwanie danych” poniżej opisujemy, jak złożyć wniosek o usunięcie konta w usłudze w chmurze.

## Przechowywanie danych

Dane w chmurze przechowujemy w AWS RDS (Postgres) w regionie eu-central-1. Codziennie powstają automatyczne kopie zapasowe. Dane są szyfrowane podczas przechowywania i przesyłania.

## Pliki cookie

Do uwierzytelniania używamy pliku cookie `session` (HttpOnly, Secure, SameSite=Lax). Nie używamy śledzących plików cookie ani narzędzi analitycznych innych dostawców. Na potrzeby własnej analityki witryny zapisujemy w pamięci lokalnej przeglądarki Twoje preferencje i, gdy jest to dozwolone, token identyfikatora odwiedzającego.

## Analityka witryny

W witrynie nentaf.com korzystamy z własnego narzędzia analitycznego, aby zrozumieć, jak użytkownicy trafiają na witrynę i jak z niej korzystają, oraz ulepszać jej strony i nawigację.

Gdy analityka witryny jest włączona w Twojej przeglądarce, rejestrujemy wyświetlenia wybranych publicznych stron, sygnał, że strona była widoczna łącznie przez co najmniej 10 sekund i podjęto na niej działanie, oraz kliknięcia wybranych linków, na przykład linku otwierającego aplikację. Każde zdarzenie obejmuje czas i ustalony z góry identyfikator strony. Kliknięcia obejmują również ustalony z góry identyfikator linku. Przy wyświetleniach stron zapisujemy język strony, ogólny typ urządzenia i sposób dotarcia na stronę, na przykład z wyszukiwarki. Jeśli rozpoznamy witrynę odsyłającą na podstawie ustalonej listy, zapisujemy również jej nazwę.

Żądania analityczne nie zawierają plików cookie służących do logowania, aktywności w aplikacji Nentaf, danych konta, danych finansowych, wpisywanego tekstu, pełnych adresów URL, w tym adresów stron odsyłających, ani parametrów URL.

Gdy analityka jest włączona, ustalamy przybliżony kraj połączenia, by zdecydować, czy poprosić Cię o zgodę. Trwałego identyfikatora odwiedzającego używamy wyłącznie za Twoją zgodą w Europejskim Obszarze Gospodarczym (EOG), Zjednoczonym Królestwie, na Wyspach Alandzkich, w Gujanie Francuskiej, na Gwadelupie i Martynice, we francuskiej części Saint-Martin, na Reunionie i Majotcie, a także gdy nie możemy ustalić kraju. W tych przypadkach wyświetlamy baner z prośbą o zgodę, jeśli nie masz jeszcze zapisanej decyzji. W innych krajach, które możemy ustalić, automatycznie nadajemy własny identyfikator, jeśli pozwalają na to Twoje ustawienia analityki i identyfikator nie został przez Ciebie odrzucony.

Identyfikator jest generowany losowo i pomaga rozpoznawać kolejne wizyty z tej samej przeglądarki. Jego token przechowujemy w pamięci lokalnej przeglądarki (`localStorage`). Każdy token jest ważny przez 90 dni. Możemy też przypisać część interakcji i kliknięć do odpowiedniego wyświetlenia strony.

W przypadku zdarzeń zbieranych bez trwałego identyfikatora, także zanim podejmiesz decyzję lub po odrzuceniu identyfikatora, nasza usługa może utworzyć tymczasowy pseudonim na podstawie adresu IP połączenia uzyskanego z zaufanego źródła i ciągu identyfikującego przeglądarkę (user-agent), jeśli obie informacje nadają się do użycia. Pseudonim pozwala łączyć aktywność tylko w obrębie tego samego dnia kalendarzowego według UTC. Każdego dnia używamy nowego losowego klucza i usuwamy go krótko po zakończeniu dnia. Po usunięciu klucza nie można odtworzyć pseudonimu dla tego dnia na podstawie adresu IP i ciągu user-agent. Zdarzenia już zapisane tego dnia mogą nadal mieć ten sam pseudonim. W danych analitycznych nie przechowujemy adresu IP ani ciągu user-agent w pierwotnej postaci.

Identyfikator możesz odrzucić na banerze. Aby wycofać zgodę i usunąć zapisany token, wyłącz **Zezwól na użycie identyfikatora odwiedzającego** w sekcji **Ustawienia analityki** na dole tej strony lub w stopce witryny. Aby zatrzymać wszystkie żądania analityczne z tej przeglądarki, wyłącz **Analityka witryny**. Token, którego użycie jest nadal dozwolone, pozostaje w pamięci lokalnej. Po wygaśnięciu nie można go użyć. Twoje wybory są zapisywane w tej przeglądarce. Gdy wykryjemy sygnał Global Privacy Control (GPC) lub Do Not Track (DNT), zatrzymujemy żądania analityczne, usuwamy zapisany token i usuwamy wcześniejszą zgodę. Zachowujemy wcześniejszą odmowę, jeśli została zapisana.

Poszczególne rekordy zdarzeń w aktywnej bazie analitycznej można usuwać po 90 dniach. Czyszczenie jest zaplanowane co pięć minut. Po udanym uruchomieniu rekordy, które osiągnęły ten wiek, są usuwane partiami. W zaszyfrowanej kolejce przetwarzania ustawiono jednodniowy okres przechowywania wiadomości, a w zaszyfrowanej kolejce wiadomości, których nie udało się przetworzyć, trzydniowy. Kopie zapasowe RDS są przechowywane przez siedem dni, a codzienne kopie AWS Backup przez 35 dni.

Pytania lub prośby dotyczące analityki witryny możesz zgłosić przez [Pomoc](/pl/support/). Opisana poniżej procedura usuwania konta w aplikacji dotyczy danych konta w usłudze w chmurze.

## Usuwanie danych

W ustawieniach aplikacji możesz złożyć wniosek o usunięcie konta w usłudze w chmurze. Gdy zaakceptujemy wniosek, usuwamy Twoje konto i prywatne rekordy z produkcyjnej bazy danych oraz usuwamy obszary robocze, w których jesteś jedynym członkiem. Po zaakceptowaniu wniosku osobno usuwamy Twoją tożsamość używaną do logowania i zapisane pliki czatu.

Dane finansowe i publiczne linki pozostają we współdzielonych obszarach roboczych, a pozostali członkowie zachowują do nich dostęp. Jeśli obszar roboczy, w którym jesteś jedynym członkiem, zawiera prywatne dane należące do innego konta lub ustawienia udostępniania danych miesięcznych nadal powiązane z innym kontem, nawet jeśli udostępnianie jest wyłączone, skontaktuj się z zespołem wsparcia w sprawie rozpatrzenia wniosku o usunięcie konta.

W regularnych kopiach zapasowych bazy danych dane mogą pozostać przez maksymalnie 35 dni. Inne kopie zapasowe, logi usługi i audytu oraz kopie przechowywane przez podmioty trzecie podlegają odrębnym okresom przechowywania. W przypadku własnego hostingu bezpośrednio zarządzasz bazą danych.

## Otwarty kod źródłowy

Cały kod źródłowy jest otwarty. Możesz dokładnie sprawdzić, co aplikacja robi z Twoimi danymi.
