/* Geschrieben von monitor/dossier.py. Nicht von Hand ändern. Steht auf jeder Seite nach texte.js. */
(()=>{const neu={},weg=["leo-wobbe", "louis-thoele", "samuel-dos-santos", "thorsten-toennies"],T=window.FM_SPIELER_TEXTE;window.FM_KADER=true;
for(const k in neu)T[k]??=neu[k];
for(const k of weg)if(T[k])T[k].reihe="Abgänge";})();
