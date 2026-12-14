// Allgemeine Geschäftsbedingungen von Celina.Design, Stand Dezember 2026
export const agbStand = 'Dezember 2026';

export type AgbClause = { n: string; text: string; list?: string[] };
export type AgbSection = { n: number; title: string; clauses: AgbClause[] };

export const agb: AgbSection[] = [
  {
    "n": 1,
    "title": "Geltungsbereich",
    "clauses": [
      {
        "n": "1.1",
        "text": "Diese Allgemeinen Geschäftsbedingungen (nachfolgend „AGB“) gelten für sämtliche Angebote, Verträge und Leistungen von Celina.Design (nachfolgend „Auftragnehmerin“) gegenüber unternehmerisch tätigen Auftraggebern."
      },
      {
        "n": "1.2",
        "text": "Die AGB gelten insbesondere für Leistungen in den Bereichen Branding, Corporate Design, Grafikdesign, Webdesign, Website-Entwicklung, digitale Kommunikation, Content-Erstellung, Suchmaschinenoptimierung und damit verbundene Beratungsleistungen."
      },
      {
        "n": "1.3",
        "text": "Individuelle schriftliche Vereinbarungen und ausdrücklich vereinbarte Leistungsbeschreibungen haben Vorrang vor diesen AGB."
      },
      {
        "n": "1.4",
        "text": "Abweichende Geschäftsbedingungen des Auftraggebers gelten nur, sofern ihnen ausdrücklich zugestimmt wurde."
      }
    ]
  },
  {
    "n": 2,
    "title": "Angebote und Vertragsabschluss",
    "clauses": [
      {
        "n": "2.1",
        "text": "Angebote sind, sofern nicht ausdrücklich anders angegeben, freibleibend und für 30 Kalendertage ab Ausstellungsdatum gültig."
      },
      {
        "n": "2.2",
        "text": "Ein Vertragsverhältnis kommt durch schriftliche Annahme eines Angebots, ausdrückliche Auftragsbestätigung oder eine anderweitige nachweisbare übereinstimmende Beauftragung zustande."
      },
      {
        "n": "2.3",
        "text": "Maßgeblich für den Leistungsumfang sind das bestätigte Angebot sowie ergänzende schriftliche Vereinbarungen."
      },
      {
        "n": "2.4",
        "text": "Mündliche Besprechungen, Präsentationen, Referenzen, unverbindliche Empfehlungen oder beispielhafte Darstellungen begründen für sich allein keinen zusätzlichen Leistungsanspruch."
      }
    ]
  },
  {
    "n": 3,
    "title": "Leistungsumfang",
    "clauses": [
      {
        "n": "3.1",
        "text": "Die Auftragnehmerin erbringt die im Angebot ausdrücklich angeführten Leistungen entsprechend dem vereinbarten Projektumfang und nach fachlich anerkannten Grundsätzen."
      },
      {
        "n": "3.2",
        "text": "Nicht ausdrücklich vereinbarte Leistungen sind nicht Bestandteil des Auftrags. Dies betrifft insbesondere zusätzliche Seiten, Layouts, Sprachversionen, Integrationen, Schnittstellen, Automatisierungen, CMS-Funktionen und individuelle technische Erweiterungen."
      },
      {
        "n": "3.3",
        "text": "Die Auftragnehmerin entscheidet innerhalb des vereinbarten Leistungsumfangs über die gestalterische und technische Umsetzung, sofern keine konkreten abweichenden Anforderungen vereinbart wurden."
      },
      {
        "n": "3.4",
        "text": "Die Verwendung bestehender technischer Systeme, Frameworks, Content-Management-Systeme oder Open-Source-Lösungen begründet keinen Anspruch auf die Einrichtung sämtlicher grundsätzlich verfügbarer Funktionen dieser Systeme."
      },
      {
        "n": "3.5",
        "text": "Ein Anspruch auf die Umsetzung bestimmter technischer Lösungswege oder die Verwendung bestimmter Technologien besteht nur bei ausdrücklicher Vereinbarung."
      }
    ]
  },
  {
    "n": 4,
    "title": "Mitwirkungspflichten des Auftraggebers",
    "clauses": [
      {
        "n": "4.1",
        "text": "Der Auftraggeber verpflichtet sich, sämtliche für die Projektdurchführung erforderlichen Informationen, Inhalte, Zugangsdaten, Bildmaterialien, Freigaben und Entscheidungen vollständig und rechtzeitig bereitzustellen."
      },
      {
        "n": "4.2",
        "text": "Der Auftraggeber benennt nach Möglichkeit eine verantwortliche Ansprechperson, welche Rückmeldungen bündelt und verbindliche Entscheidungen trifft."
      },
      {
        "n": "4.3",
        "text": "Rückmeldungen mehrerer beteiligter Personen sind durch den Auftraggeber vor Übermittlung an die Auftragnehmerin abzustimmen."
      },
      {
        "n": "4.4",
        "text": "Verzögerungen aufgrund fehlender Inhalte, ausstehender Freigaben, nachträglich geänderter Anforderungen oder mangelnder Mitwirkung verlängern vereinbarte Projektfristen entsprechend."
      },
      {
        "n": "4.5",
        "text": "Hierdurch verursachter, nachweisbarer zusätzlicher Arbeitsaufwand kann nach vorheriger Information des Auftraggebers gesondert verrechnet werden."
      }
    ]
  },
  {
    "n": 5,
    "title": "Projektablauf und Freigaben",
    "clauses": [
      {
        "n": "5.1",
        "text": "Die Projektdurchführung kann in einzelne Phasen unterteilt werden, insbesondere Strategie, Konzeption, Gestaltung, Entwicklung, Qualitätssicherung und Übergabe."
      },
      {
        "n": "5.2",
        "text": "Die Freigabe einer Projektphase bildet die Grundlage für die nachfolgenden Arbeiten."
      },
      {
        "n": "5.3",
        "text": "Nachträgliche Änderungen an bereits freigegebenen Konzepten, Designs, Strukturen oder Funktionen gelten als Leistungsänderungen, sofern sie nicht der Behebung eines Mangels dienen."
      },
      {
        "n": "5.4",
        "text": "Eine nachträgliche Änderung persönlicher gestalterischer Präferenzen stellt keinen Mangel dar, sofern die Umsetzung den vereinbarten Anforderungen entspricht."
      },
      {
        "n": "5.5",
        "text": "Freigaben können schriftlich, insbesondere per E-Mail oder über vereinbarte digitale Kommunikations- und Projektmanagementsysteme, erfolgen."
      }
    ]
  },
  {
    "n": 6,
    "title": "Korrekturschleifen",
    "clauses": [
      {
        "n": "6.1",
        "text": "Sofern im Angebot nicht anders vereinbart, sind je vereinbarter kreativer Entwurfsphase zwei gebündelte Korrekturschleifen enthalten."
      },
      {
        "n": "6.2",
        "text": "Eine Korrekturschleife umfasst eine zusammengefasste Rückmeldung innerhalb der ursprünglich vereinbarten gestalterischen oder funktionalen Aufgabenstellung."
      },
      {
        "n": "6.3",
        "text": "Neue Entwurfsrichtungen, grundlegende Konzeptänderungen sowie zusätzliche oder nachträglich geänderte Anforderungen gelten nicht als gewöhnliche Korrekturschleifen."
      },
      {
        "n": "6.4",
        "text": "Weitere Korrekturschleifen und Änderungen außerhalb des vereinbarten Leistungsumfangs werden nach vorheriger Abstimmung gesondert verrechnet."
      },
      {
        "n": "6.5",
        "text": "Die Behebung berechtigter Mängel wird nicht auf vereinbarte Korrekturschleifen angerechnet."
      }
    ]
  },
  {
    "n": 7,
    "title": "Zusatzleistungen und Änderungswünsche",
    "clauses": [
      {
        "n": "7.1",
        "text": "Leistungen, die über den ursprünglich vereinbarten Projektumfang hinausgehen, stellen Zusatzleistungen dar."
      },
      {
        "n": "7.2",
        "text": "Dazu zählen insbesondere:",
        "list": [
          "zusätzliche Seiten, Seitentemplates und Sprachversionen;",
          "neue oder erweiterte Website-Komponenten;",
          "individuelle CMS-Anpassungen;",
          "zusätzliche redaktionelle Einstellungsmöglichkeiten;",
          "Pop-ups, interaktive Karten und individuelle Illustrationen;",
          "zusätzliche Formulare, Schnittstellen und Automatisierungen;",
          "Änderungen bereits freigegebener Designs;",
          "erweiterte SEO-, GEO- und Tracking-Funktionen;",
          "zusätzliche Dokumentationen und Schulungen."
        ]
      },
      {
        "n": "7.3",
        "text": "Zusatzleistungen bedürfen einer nachweisbaren Beauftragung. Umfang und Vergütung werden vor der Umsetzung abgestimmt."
      },
      {
        "n": "7.4",
        "text": "Kann der Aufwand nicht abschließend bestimmt werden, kann eine Abrechnung nach tatsächlichem Zeitaufwand auf Grundlage eines vereinbarten Stundensatzes erfolgen."
      },
      {
        "n": "7.5",
        "text": "Kulanzleistungen begründen keinen Anspruch auf weitere unentgeltliche Anpassungen oder vergleichbare Leistungen in zukünftigen Projekten."
      }
    ]
  },
  {
    "n": 8,
    "title": "Termine und unvorhersehbare Ereignisse",
    "clauses": [
      {
        "n": "8.1",
        "text": "Projekttermine sind unverbindliche Planungsangaben, sofern sie nicht ausdrücklich als verbindlich vereinbart wurden."
      },
      {
        "n": "8.2",
        "text": "Die Einhaltung vereinbarter Termine setzt die rechtzeitige Erfüllung sämtlicher Mitwirkungspflichten des Auftraggebers voraus."
      },
      {
        "n": "8.3",
        "text": "Bei unvorhersehbaren und von der Auftragnehmerin nicht zu vertretenden Ereignissen, insbesondere schwerwiegender Erkrankung, Unfall, Krankenhausaufenthalt, höherer Gewalt oder erheblichen externen technischen Störungen, verlängern sich betroffene Leistungsfristen um einen angemessenen Zeitraum."
      },
      {
        "n": "8.4",
        "text": "Die Auftragnehmerin informiert den Auftraggeber, sobald dies unter den gegebenen Umständen zumutbar ist, über wesentliche Auswirkungen auf den Projektablauf."
      },
      {
        "n": "8.5",
        "text": "Die Auftragnehmerin ist berechtigt, zur Aufrechterhaltung des Projektfortschritts geeignete Kooperationspartner oder externe Fachkräfte einzusetzen."
      },
      {
        "n": "8.6",
        "text": "Eine persönliche Arbeitsleistung während einer krankheitsbedingten Arbeitsunfähigkeit wird nicht geschuldet."
      },
      {
        "n": "8.7",
        "text": "Gesetzliche Rücktrittsrechte und sonstige zwingende Ansprüche bleiben unberührt."
      }
    ]
  },
  {
    "n": 9,
    "title": "Externe Dienstleister und Kooperationspartner",
    "clauses": [
      {
        "n": "9.1",
        "text": "Die Auftragnehmerin ist berechtigt, zur Erfüllung vereinbarter Leistungen geeignete externe Dienstleister, Entwickler, Fotografen, Texter und sonstige Fachkräfte einzusetzen."
      },
      {
        "n": "9.2",
        "text": "Die Auftragnehmerin bleibt für die vertragsgemäße Erbringung der von ihr geschuldeten Leistungen verantwortlich."
      },
      {
        "n": "9.3",
        "text": "Ein Anspruch auf die persönliche Mitwirkung bestimmter Kooperationspartner besteht nur bei ausdrücklicher Vereinbarung."
      },
      {
        "n": "9.4",
        "text": "Verträge, die der Auftraggeber unmittelbar mit Drittanbietern abschließt, begründen ein eigenständiges Vertragsverhältnis zwischen diesen Parteien."
      }
    ]
  },
  {
    "n": 10,
    "title": "Technische Systeme und Drittanbieter",
    "clauses": [
      {
        "n": "10.1",
        "text": "Websites und digitale Anwendungen können auf bestehenden Content-Management-Systemen, Frameworks, Bibliotheken, Plug-ins und externen Diensten basieren."
      },
      {
        "n": "10.2",
        "text": "Systembedingte Eigenschaften und Einschränkungen stellen keinen Mangel dar, sofern die vereinbarten Funktionen ordnungsgemäß erfüllt werden und keine abweichenden Eigenschaften zugesichert wurden."
      },
      {
        "n": "10.3",
        "text": "Die Anpassung vorhandener Systemoberflächen, die Aktivierung zusätzlicher Systemfunktionen sowie die Entwicklung individueller Erweiterungen sind nur dann geschuldet, wenn sie ausdrücklich vereinbart wurden."
      },
      {
        "n": "10.4",
        "text": "Für nachträgliche Änderungen, Preisänderungen, Funktionsänderungen oder Einstellungen von Drittanbieterdiensten, welche die Auftragnehmerin nicht zu vertreten hat, übernimmt sie keine Verantwortung."
      },
      {
        "n": "10.5",
        "text": "Laufende Lizenz-, Hosting-, Domain-, Schnittstellen- und Abonnementkosten trägt der Auftraggeber, sofern nicht ausdrücklich anders vereinbart."
      },
      {
        "n": "10.6",
        "text": "Lizenzbedingungen und Nutzungsbeschränkungen der eingesetzten Drittanbieter bleiben unberührt."
      }
    ]
  },
  {
    "n": 11,
    "title": "Responsive Gestaltung und Bilddarstellung",
    "clauses": [
      {
        "n": "11.1",
        "text": "Websites werden entsprechend dem vereinbarten Umfang für unterschiedliche Bildschirmgrößen und zum Zeitpunkt der Umsetzung gängige Browser entwickelt."
      },
      {
        "n": "11.2",
        "text": "Aufgrund unterschiedlicher Bildschirmgrößen, Auflösungen und Seitenverhältnisse können sich Umbrüche, Abstände und sichtbare Bildausschnitte unterscheiden."
      },
      {
        "n": "11.3",
        "text": "Eine pixelidentische Darstellung auf sämtlichen Endgeräten, Browsern und Bildschirmgrößen wird nicht geschuldet."
      },
      {
        "n": "11.4",
        "text": "Abweichungen zwischen statischen Screendesigns und responsiver Darstellung stellen keinen Mangel dar, sofern die vereinbarte Gestaltung und Funktionalität gewahrt bleiben."
      },
      {
        "n": "11.5",
        "text": "Individuelle Bildzuschnitte für einzelne Endgeräte, zusätzliche Bildformate und erweiterte redaktionelle Bildsteuerungen sind gesonderte Leistungen, sofern sie nicht ausdrücklich vereinbart wurden."
      }
    ]
  },
  {
    "n": 12,
    "title": "Inhalte, rechtliche Anforderungen und externe Prüfungen",
    "clauses": [
      {
        "n": "12.1",
        "text": "Der Auftraggeber ist für die Richtigkeit, Vollständigkeit und Rechtmäßigkeit der von ihm bereitgestellten oder freigegebenen Inhalte verantwortlich."
      },
      {
        "n": "12.2",
        "text": "Dies betrifft insbesondere Preise, Angebote, Leistungsbeschreibungen, Unternehmensangaben, Bildmaterialien, Impressum, Datenschutzerklärungen und Allgemeine Geschäftsbedingungen."
      },
      {
        "n": "12.3",
        "text": "Die technische Einbindung rechtlicher Inhalte stellt keine Rechtsberatung oder verbindliche rechtliche Prüfung dar."
      },
      {
        "n": "12.4",
        "text": "Besondere Anforderungen an Datenschutz, Barrierefreiheit, branchenspezifische Vorgaben und sonstige gesetzliche Standards sind bei der Leistungsbeschreibung zu berücksichtigen. Zwingende gesetzliche Verpflichtungen der Auftragnehmerin bleiben unberührt."
      },
      {
        "n": "12.5",
        "text": "Suchmaschinenoptimierung, strukturierte Daten und Maßnahmen zur Verbesserung der digitalen Sichtbarkeit werden entsprechend dem vereinbarten Leistungsumfang umgesetzt."
      },
      {
        "n": "12.6",
        "text": "Bestimmte Platzierungen bei Suchmaschinen, Darstellungen in KI-Systemen, Besucherzahlen, Buchungszahlen oder sonstige wirtschaftliche Ergebnisse werden nicht garantiert."
      },
      {
        "n": "12.7",
        "text": "Ergebnisse externer Website-Audits, SEO-Checks oder technischer Bewertungssysteme begründen keinen automatischen Anspruch auf zusätzliche Leistungen. Berechtigte Beanstandungen hinsichtlich des vereinbarten Leistungsumfangs bleiben davon unberührt."
      }
    ]
  },
  {
    "n": 13,
    "title": "Projektabnahme und Übergabe",
    "clauses": [
      {
        "n": "13.1",
        "text": "Nach Fertigstellung stellt die Auftragnehmerin die vereinbarten Leistungen zur Prüfung und Abnahme bereit."
      },
      {
        "n": "13.2",
        "text": "Der Auftraggeber verpflichtet sich, die bereitgestellten Leistungen innerhalb von 14 Kalendertagen zu prüfen und die Abnahme zu erklären oder konkrete Mängel mitzuteilen."
      },
      {
        "n": "13.3",
        "text": "Beanstandungen sollen nachvollziehbar und unter Angabe der betroffenen Seite, Funktion, des verwendeten Endgeräts sowie gegebenenfalls des Browsers beschrieben werden."
      },
      {
        "n": "13.4",
        "text": "Unwesentliche Mängel, welche die bestimmungsgemäße Nutzung nicht erheblich beeinträchtigen, berechtigen nicht zur Verweigerung der Abnahme. Ansprüche auf deren Behebung bleiben unberührt."
      },
      {
        "n": "13.5",
        "text": "Erfolgt innerhalb der Prüfungsfrist keine Rückmeldung, kann die Auftragnehmerin eine angemessene Nachfrist zur Abnahme setzen."
      },
      {
        "n": "13.6",
        "text": "Eine vorbehaltlose produktive Nutzung der ausdrücklich als fertiggestellt übergebenen Leistungen kann nach Maßgabe der gesetzlichen Bestimmungen als Abnahme gewertet werden."
      },
      {
        "n": "13.7",
        "text": "Umfang und Form von Einschulungen, Handbüchern, technischen Dokumentationen und sonstigen Übergabeleistungen richten sich nach dem bestätigten Angebot."
      },
      {
        "n": "13.8",
        "text": "Die Projektabnahme begründet keinen Anspruch auf nachträgliche Erweiterungen oder fortlaufende Optimierungen außerhalb des vereinbarten Leistungsumfangs."
      }
    ]
  },
  {
    "n": 14,
    "title": "Gewährleistung und Fehlerbehebungen",
    "clauses": [
      {
        "n": "14.1",
        "text": "Es gelten die gesetzlichen Gewährleistungsbestimmungen, soweit keine wirksame abweichende Vereinbarung getroffen wurde."
      },
      {
        "n": "14.2",
        "text": "Ein Mangel liegt insbesondere vor, wenn die erbrachte Leistung von ausdrücklich vereinbarten oder gesetzlich geschuldeten Eigenschaften abweicht."
      },
      {
        "n": "14.3",
        "text": "Die Auftragnehmerin erhält die Möglichkeit, berechtigte Mängel innerhalb einer angemessenen Frist zu prüfen und zu beheben."
      },
      {
        "n": "14.4",
        "text": "Neue Funktionswünsche, geänderte Präferenzen oder Anforderungen außerhalb des vereinbarten Leistungsumfangs stellen keine Mängel dar."
      },
      {
        "n": "14.5",
        "text": "Fehler, die nachweislich durch Änderungen des Auftraggebers, externe Entwickler, unsachgemäße Bedienung oder nachträgliche Veränderungen von Drittanbietersystemen verursacht wurden und von der Auftragnehmerin nicht zu vertreten sind, unterliegen nicht ihrer Gewährleistungspflicht."
      },
      {
        "n": "14.6",
        "text": "Die Behebung solcher Fehler kann als gesonderte Leistung beauftragt werden."
      },
      {
        "n": "14.7",
        "text": "Gesetzliche Gewährleistungsrechte werden durch die Abnahme oder eine Freigabe nicht pauschal ausgeschlossen."
      }
    ]
  },
  {
    "n": 15,
    "title": "Wartung, Support und Weiterentwicklung",
    "clauses": [
      {
        "n": "15.1",
        "text": "Mit der vereinbarten Projektübergabe endet die reguläre Projektdurchführung. Gesetzliche Gewährleistungsansprüche bleiben bestehen."
      },
      {
        "n": "15.2",
        "text": "Eine laufende Betreuung, technische Überwachung oder Aktualisierung der Website ist nur Bestandteil des Auftrags, sofern ein entsprechender Wartungs- oder Betreuungsvertrag abgeschlossen wurde."
      },
      {
        "n": "15.3",
        "text": "Ohne gesonderte Vereinbarung besteht insbesondere keine Verpflichtung zur fortlaufenden Durchführung von:",
        "list": [
          "System- und Sicherheitsupdates;",
          "Backups und Wiederherstellungen;",
          "regelmäßigen Funktionsprüfungen;",
          "Anpassungen an neue Browser oder Betriebssysteme;",
          "redaktionellen Änderungen;",
          "Anpassungen an geänderte Drittanbieter-Schnittstellen;",
          "laufenden SEO- und GEO-Optimierungen;",
          "Anpassungen an nachträglich geänderte rechtliche Anforderungen."
        ]
      },
      {
        "n": "15.4",
        "text": "Support- und Weiterentwicklungsleistungen außerhalb gesetzlicher Gewährleistungspflichten werden nach gesonderter Beauftragung verrechnet."
      }
    ]
  },
  {
    "n": 16,
    "title": "Urheberrecht und Nutzungsrechte",
    "clauses": [
      {
        "n": "16.1",
        "text": "Sämtliche Urheberrechte an den von der Auftragnehmerin oder ihren Kooperationspartnern geschaffenen Werken verbleiben bei den jeweiligen Urhebern. Gesetzlich oder vertraglich bestehende Verwertungsrechte bleiben unberührt."
      },
      {
        "n": "16.2",
        "text": "Dies betrifft insbesondere Konzepte, Entwürfe, Corporate Designs, Logos, Illustrationen, Screendesigns, Layouts, Designsysteme, Texte, Animationen, Quellcodes, Softwarearchitekturen und technische Entwicklungslösungen."
      },
      {
        "n": "16.3",
        "text": "Der Auftraggeber erhält nach vollständiger Bezahlung der für die jeweiligen Werke vereinbarten Vergütung eine zweckgebundene, grundsätzlich nicht ausschließliche Werknutzungsbewilligung gemäß § 24 UrhG, sofern nicht ausdrücklich eine weitergehende Rechteübertragung vereinbart wurde."
      },
      {
        "n": "16.4",
        "text": "Die Nutzungsbewilligung erstreckt sich auf die bestimmungsgemäße Nutzung der final freigegebenen und übergebenen Werke für das konkret beauftragte Unternehmen beziehungsweise Projekt."
      },
      {
        "n": "16.5",
        "text": "Sofern nicht anders vereinbart, ist diese projektbezogene Nutzung zeitlich und räumlich unbeschränkt, jedoch hinsichtlich ihres Verwendungszwecks beschränkt."
      },
      {
        "n": "16.6",
        "text": "Für Corporate Designs und Logos umfasst die bestimmungsgemäße Nutzung die vereinbarte geschäftliche Markenkommunikation des Auftraggebers. Eine anderweitige Verwertung für fremde Unternehmen oder unabhängige Projekte ist nicht gestattet."
      },
      {
        "n": "16.7",
        "text": "Für Websites umfasst die Nutzungsbewilligung den Betrieb, die redaktionelle Pflege, die technische Wartung und die projektbezogene Weiterentwicklung der konkret beauftragten Website."
      },
      {
        "n": "16.8",
        "text": "Eine vollständige, ausschließliche oder vom vereinbarten Projekt losgelöste Übertragung sämtlicher Verwertungsrechte ist nicht Bestandteil des regulären Leistungsumfangs."
      },
      {
        "n": "16.9",
        "text": "Der isolierte Weiterverkauf, die kommerzielle Weiterverwertung, die Unterlizenzierung oder die Übernahme geschützter Designs und technischer Komponenten für andere Projekte bedarf der vorherigen Zustimmung der jeweiligen Rechteinhaber."
      },
      {
        "n": "16.10",
        "text": "Allgemeine Gestaltungsmethoden, technische Lösungsansätze, Programmierlogiken, wiederverwendbare Komponenten, Werkzeuge und das im Rahmen des Projekts erworbene Know-how dürfen von der Auftragnehmerin und ihren Kooperationspartnern weiterhin für andere Projekte verwendet werden."
      },
      {
        "n": "16.11",
        "text": "Individuelle Markenkennzeichen sowie vertrauliche und eindeutig dem Auftraggeber zuordenbare Inhalte werden nicht für fremde Unternehmen übernommen."
      },
      {
        "n": "16.12",
        "text": "Rechte an Open-Source-Software und sonstigen Drittanbieter-Komponenten richten sich ausschließlich nach den jeweiligen Lizenzbedingungen. Diese AGB schränken die aus solchen Lizenzen gewährten Rechte nicht ein."
      },
      {
        "n": "16.13",
        "text": "Die Weitergabe projektbezogener Dateien und Zugänge an vom Auftraggeber beauftragte Dienstleister ist zulässig, soweit dies zur bestimmungsgemäßen Wartung, Pflege oder Weiterentwicklung des beauftragten Projekts erforderlich ist. Eine eigenständige Verwertung für andere Zwecke ist davon nicht umfasst."
      }
    ]
  },
  {
    "n": 17,
    "title": "Offene Dateien, Entwürfe und Quellcode",
    "clauses": [
      {
        "n": "17.1",
        "text": "Die Vergütung umfasst grundsätzlich die vereinbarten finalen Arbeitsergebnisse in den vorgesehenen Übergabeformaten."
      },
      {
        "n": "17.2",
        "text": "Offene Arbeitsdateien, interne Entwurfsdateien und nicht ausgewählte Gestaltungsvarianten sind nur dann Bestandteil der Übergabe, wenn dies ausdrücklich vereinbart wurde."
      },
      {
        "n": "17.3",
        "text": "Dies betrifft insbesondere:",
        "list": [
          "offene Figma-Dateien;",
          "Adobe Illustrator-, InDesign- und Photoshop-Arbeitsdateien;",
          "interne Designbibliotheken;",
          "nicht ausgewählte Logoentwürfe;",
          "Rohdaten und unbearbeitete Bilddateien;",
          "interne Dokumentationen und Arbeitsmaterialien;",
          "projektübergreifend eingesetzte Entwicklungswerkzeuge."
        ]
      },
      {
        "n": "17.4",
        "text": "Die Übergabe projektspezifischer Quellcodes, Repositories, Deployment-Konfigurationen und technischer Dokumentationen richtet sich nach dem vereinbarten Leistungsumfang."
      },
      {
        "n": "17.5",
        "text": "Die vereinbarte technische Übergabe der Website sowie gesetzliche Ansprüche dürfen durch diese Bestimmungen nicht beeinträchtigt werden."
      },
      {
        "n": "17.6",
        "text": "Die Herausgabe einer Datei oder eines Quellcodes stellt keine Übertragung ausschließlicher Verwertungsrechte dar."
      }
    ]
  },
  {
    "n": 18,
    "title": "Referenznutzung und Eigenwerbung",
    "clauses": [
      {
        "n": "18.1",
        "text": "Die Auftragnehmerin behält sich ausdrücklich das Recht vor, öffentlich zugänglich gemachte oder zur Veröffentlichung freigegebene Projekte als eigene Referenz zu präsentieren."
      },
      {
        "n": "18.2",
        "text": "Dieses Recht umfasst insbesondere die Darstellung von:",
        "list": [
          "Corporate Designs und Logos;",
          "Screendesigns und Website-Ansichten;",
          "Illustrationen und Drucksorten;",
          "öffentlich sichtbaren Projektergebnissen;",
          "projektbezogenen Gestaltungsprozessen, soweit diese keine vertraulichen Informationen enthalten."
        ]
      },
      {
        "n": "18.3",
        "text": "Die Präsentation ist insbesondere auf der eigenen Website, im Portfolio, in sozialen Medien, bei Präsentationen, in Bewerbungsunterlagen, bei Designwettbewerben und im Rahmen der Eigenwerbung zulässig."
      },
      {
        "n": "18.4",
        "text": "Der Name und die öffentlich verwendeten Markenkennzeichen des Auftraggebers dürfen zur sachlichen Zuordnung der Referenz verwendet werden. Rechte Dritter, Datenschutz und berechtigte Geheimhaltungsinteressen bleiben gewahrt."
      },
      {
        "n": "18.5",
        "text": "Das Referenzrecht bleibt auch nach Projektabschluss, Beendigung der Zusammenarbeit oder späterer Weiterentwicklung des Projekts bestehen."
      },
      {
        "n": "18.6",
        "text": "Bei nachträglich veränderten Projekten ist die Auftragnehmerin berechtigt, den ursprünglich von ihr gestalteten Projektstand als solchen zu dokumentieren und zu präsentieren."
      },
      {
        "n": "18.7",
        "text": "Eine Einschränkung des Referenzrechts bedarf einer gesonderten Vereinbarung. Berechtigte gesetzliche Unterlassungsansprüche bleiben unberührt."
      }
    ]
  },
  {
    "n": 19,
    "title": "Urhebernennung und Credits",
    "clauses": [
      {
        "n": "19.1",
        "text": "Die Auftragnehmerin ist berechtigt, bei der Veröffentlichung ihrer Werke in branchenüblicher und angemessener Weise als Urheberin beziehungsweise verantwortliche Designerin genannt zu werden."
      },
      {
        "n": "19.2",
        "text": "Eine entsprechende Nennung kann bei Websites beispielsweise im Impressum oder an einer anderen geeigneten Stelle erfolgen."
      },
      {
        "n": "19.3",
        "text": "Die konkrete Ausgestaltung der Nennung erfolgt unter Berücksichtigung der vereinbarten Gestaltung und der gesetzlichen Urheberpersönlichkeitsrechte."
      },
      {
        "n": "19.4",
        "text": "Bei wesentlichen nachträglichen Änderungen durch Dritte kann die Auftragnehmerin verlangen, dass eine irreführende Zuordnung der veränderten Gestaltung zu ihrer ursprünglichen Arbeit unterbleibt."
      }
    ]
  },
  {
    "n": 20,
    "title": "Änderungen durch den Auftraggeber oder Dritte",
    "clauses": [
      {
        "n": "20.1",
        "text": "Der Auftraggeber ist berechtigt, die übergebenen Systeme im Rahmen der eingeräumten Nutzungsrechte selbst zu pflegen oder durch externe Dienstleister pflegen und weiterentwickeln zu lassen."
      },
      {
        "n": "20.2",
        "text": "Für Auswirkungen nachträglicher Eingriffe, welche die Auftragnehmerin nicht zu vertreten hat, übernimmt sie keine Verantwortung."
      },
      {
        "n": "20.3",
        "text": "Dies betrifft insbesondere Änderungen an:",
        "list": [
          "Quellcode und technischen Komponenten;",
          "Datenbankstrukturen;",
          "CMS-Konfigurationen;",
          "Hosting- und Servereinstellungen;",
          "Schnittstellen und Drittanbieter-Integrationen;",
          "Designsystemen und responsiven Layouts."
        ]
      },
      {
        "n": "20.4",
        "text": "Gewährleistungsansprüche hinsichtlich ursprünglicher, von solchen Änderungen unabhängiger Mängel bleiben bestehen."
      },
      {
        "n": "20.5",
        "text": "Die Prüfung und Behebung von Problemen, die durch nachträgliche Eingriffe Dritter entstanden sind, kann gesondert verrechnet werden."
      }
    ]
  },
  {
    "n": 21,
    "title": "Honorar und Zahlungsbedingungen",
    "clauses": [
      {
        "n": "21.1",
        "text": "Die Vergütung richtet sich nach dem bestätigten Angebot sowie nachträglich vereinbarten Zusatzleistungen."
      },
      {
        "n": "21.2",
        "text": "Sämtliche Preise verstehen sich in Euro und zuzüglich gesetzlicher Umsatzsteuer, sofern diese anfällt."
      },
      {
        "n": "21.3",
        "text": "Sofern keine abweichenden Zahlungsbedingungen vereinbart wurden, erfolgt die Abrechnung projektbezogener Leistungen in folgenden Teilzahlungen:",
        "list": [
          "40 % bei Beauftragung;",
          "30 % nach Freigabe des Hauptentwurfs;",
          "30 % nach vertragsgemäßer Fertigstellung beziehungsweise Abnahme."
        ]
      },
      {
        "n": "21.4",
        "text": "Rechnungen sind innerhalb von 14 Kalendertagen ab Zugang und Fälligkeit ohne Abzug zu begleichen."
      },
      {
        "n": "21.5",
        "text": "Gesondert beauftragte Zusatzleistungen können unabhängig von der Schlussrechnung abgerechnet werden."
      },
      {
        "n": "21.6",
        "text": "Nicht beauftragte Änderungswünsche und zukünftige Erweiterungen berühren die Fälligkeit bereits vertragsgemäß erbrachter und abrechenbarer Leistungen nicht."
      },
      {
        "n": "21.7",
        "text": "Gesetzliche Zurückbehaltungsrechte des Auftraggebers bleiben unberührt."
      },
      {
        "n": "21.8",
        "text": "Bei Zahlungsverzug ist die Auftragnehmerin berechtigt, gesetzliche Verzugszinsen sowie gesetzlich zulässige Betreibungskosten geltend zu machen."
      },
      {
        "n": "21.9",
        "text": "Nach angemessener schriftlicher Mahnung kann die Auftragnehmerin bei fälligen, unberechtigt offenen Forderungen weitere noch nicht erbrachte Leistungen bis zur Begleichung aussetzen, soweit dies rechtlich zulässig und verhältnismäßig ist."
      }
    ]
  },
  {
    "n": 22,
    "title": "Projektunterbrechung und vorzeitige Beendigung",
    "clauses": [
      {
        "n": "22.1",
        "text": "Wird ein Projekt auf Wunsch des Auftraggebers unterbrochen oder aufgrund fehlender Mitwirkung erheblich verzögert, können bereits erbrachte und abrechenbare Leistungen in Rechnung gestellt werden."
      },
      {
        "n": "22.2",
        "text": "Die Wiederaufnahme eines unterbrochenen Projekts erfolgt unter Berücksichtigung der verfügbaren Kapazitäten und eines gegebenenfalls aktualisierten Projektzeitplans."
      },
      {
        "n": "22.3",
        "text": "Bei einer vom Auftraggeber veranlassten vorzeitigen Vertragsbeendigung richten sich die Vergütungsansprüche der Auftragnehmerin nach den getroffenen Vereinbarungen und den gesetzlichen Bestimmungen, insbesondere § 1168 ABGB, soweit dieser anwendbar ist."
      },
      {
        "n": "22.4",
        "text": "Ersparte Aufwendungen sowie anderweitige Einkünfte sind nach Maßgabe der gesetzlichen Bestimmungen anzurechnen."
      },
      {
        "n": "22.5",
        "text": "Bereits eingeräumte Nutzungsrechte an vollständig bezahlten und eigenständig nutzbaren Teilleistungen bleiben im vereinbarten Umfang bestehen."
      },
      {
        "n": "22.6",
        "text": "Das Recht zur Vertragsauflösung aus wichtigem Grund bleibt beiden Vertragsparteien vorbehalten."
      }
    ]
  },
  {
    "n": 23,
    "title": "Haftung",
    "clauses": [
      {
        "n": "23.1",
        "text": "Die Auftragnehmerin haftet nach den gesetzlichen Bestimmungen für vorsätzlich oder grob fahrlässig verursachte Schäden sowie für Personenschäden."
      },
      {
        "n": "23.2",
        "text": "Bei leichter Fahrlässigkeit ist die Haftung für reine Vermögensschäden ausgeschlossen, soweit dies gesetzlich zulässig ist und keine wesentlichen Vertragspflichten betroffen sind."
      },
      {
        "n": "23.3",
        "text": "Für Schäden aufgrund von nicht zu vertretenden Ausfällen externer Dienste, unsachgemäßer Bedienung oder nachträglicher Änderungen durch den Auftraggeber oder Dritte haftet die Auftragnehmerin nicht."
      },
      {
        "n": "23.4",
        "text": "Der Auftraggeber ist nach erfolgter Übergabe für angemessene Datensicherungen und einen sachgerechten Betrieb der Systeme verantwortlich, sofern diese Leistungen nicht ausdrücklich durch die Auftragnehmerin übernommen wurden."
      },
      {
        "n": "23.5",
        "text": "Zwingende gesetzliche Haftungsbestimmungen bleiben unberührt."
      }
    ]
  },
  {
    "n": 24,
    "title": "Rechte an bereitgestellten Materialien",
    "clauses": [
      {
        "n": "24.1",
        "text": "Der Auftraggeber stellt sicher, dass er über die erforderlichen Nutzungsrechte an den von ihm zur Verfügung gestellten Materialien verfügt."
      },
      {
        "n": "24.2",
        "text": "Dies betrifft insbesondere Fotografien, Videos, Texte, Logos, Schriftarten und sonstige geschützte Inhalte."
      },
      {
        "n": "24.3",
        "text": "Der Auftraggeber räumt der Auftragnehmerin die zur Durchführung des Auftrags erforderlichen Nutzungsrechte an diesen Materialien ein."
      },
      {
        "n": "24.4",
        "text": "Werden aufgrund einer vom Auftraggeber zu vertretenden Rechtsverletzung Ansprüche Dritter gegen die Auftragnehmerin erhoben, hat der Auftraggeber die hierdurch verursachten berechtigten Schäden und erforderlichen Rechtsverteidigungskosten nach Maßgabe der gesetzlichen Bestimmungen zu ersetzen."
      },
      {
        "n": "24.5",
        "text": "Die Auftragnehmerin bleibt für die Rechtmäßigkeit der von ihr selbst beschafften Materialien im Rahmen ihrer vertraglichen Verpflichtungen verantwortlich."
      }
    ]
  },
  {
    "n": 25,
    "title": "Vertraulichkeit und Datenschutz",
    "clauses": [
      {
        "n": "25.1",
        "text": "Beide Vertragsparteien verpflichten sich, vertrauliche Informationen, Zugangsdaten, interne Unterlagen und Geschäftsgeheimnisse der jeweils anderen Partei vertraulich zu behandeln."
      },
      {
        "n": "25.2",
        "text": "Diese Verpflichtung besteht auch nach Beendigung des Vertragsverhältnisses fort."
      },
      {
        "n": "25.3",
        "text": "Eine Weitergabe an eingesetzte Kooperationspartner ist zulässig, soweit dies zur Vertragserfüllung erforderlich ist und entsprechende Vertraulichkeits- und Datenschutzpflichten eingehalten werden."
      },
      {
        "n": "25.4",
        "text": "Personenbezogene Daten werden entsprechend den geltenden datenschutzrechtlichen Bestimmungen verarbeitet."
      },
      {
        "n": "25.5",
        "text": "Soweit die Auftragnehmerin personenbezogene Daten im Auftrag des Auftraggebers verarbeitet, wird erforderlichenfalls eine gesonderte Auftragsverarbeitungsvereinbarung gemäß Art. 28 DSGVO abgeschlossen."
      },
      {
        "n": "25.6",
        "text": "Die vereinbarte Referenznutzung öffentlich zugänglicher Projektinhalte bleibt von der Vertraulichkeitsverpflichtung unberührt."
      }
    ]
  },
  {
    "n": 26,
    "title": "Aufbewahrung von Projektdateien",
    "clauses": [
      {
        "n": "26.1",
        "text": "Eine dauerhafte Archivierung sämtlicher Arbeits-, Entwurfs- und Projektdateien ist nicht Bestandteil des Leistungsumfangs, sofern sie nicht ausdrücklich vereinbart wurde."
      },
      {
        "n": "26.2",
        "text": "Der Auftraggeber ist nach erfolgter Übergabe für die sichere Aufbewahrung der übergebenen Dateien, Zugänge und Unterlagen verantwortlich."
      },
      {
        "n": "26.3",
        "text": "Interne Projektdateien können nach Ablauf von zwölf Monaten ab Projektabschluss gelöscht werden, sofern keine gesetzlichen Aufbewahrungspflichten oder berechtigten Interessen an einer weiteren Aufbewahrung entgegenstehen."
      },
      {
        "n": "26.4",
        "text": "Eine spätere Wiederbereitstellung archivierter Dateien kann nach Aufwand verrechnet werden."
      }
    ]
  },
  {
    "n": 27,
    "title": "Anwendbares Recht und Gerichtsstand",
    "clauses": [
      {
        "n": "27.1",
        "text": "Es gilt österreichisches Recht unter Ausschluss seiner Verweisungsnormen und des UN-Kaufrechts."
      },
      {
        "n": "27.2",
        "text": "Für Streitigkeiten aus dem Vertragsverhältnis wird, soweit gesetzlich zulässig, das für den Unternehmenssitz der Auftragnehmerin sachlich zuständige Gericht als ausschließlicher Gerichtsstand vereinbart."
      },
      {
        "n": "27.3",
        "text": "Die Vertragsparteien bemühen sich, Meinungsverschiedenheiten zunächst durch eine sachliche außergerichtliche Abstimmung zu lösen."
      }
    ]
  },
  {
    "n": 28,
    "title": "Schlussbestimmungen",
    "clauses": [
      {
        "n": "28.1",
        "text": "Änderungen und Ergänzungen der Projektvereinbarung sollen aus Gründen der Nachvollziehbarkeit schriftlich dokumentiert werden."
      },
      {
        "n": "28.2",
        "text": "Individuelle Vereinbarungen bleiben auch dann wirksam, wenn sie in anderer gesetzlich zulässiger Form getroffen wurden."
      },
      {
        "n": "28.3",
        "text": "Sollte eine Bestimmung dieser AGB ganz oder teilweise unwirksam sein, bleiben die übrigen Bestimmungen davon unberührt, soweit der Vertrag ohne die betreffende Bestimmung bestehen kann."
      },
      {
        "n": "28.4",
        "text": "Maßgeblich ist die bei Vertragsabschluss wirksam vereinbarte Fassung dieser AGB."
      }
    ]
  }
];
