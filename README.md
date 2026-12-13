# Stefano Valenza

Sito statico dedicato al mondo della birra, realizzato con [Astro](https://astro.build) e pubblicato su GitHub Pages:
**https://lucas-puerari.github.io/stefano-valenza/**

## Come lavorare, passo per passo

1. Apri **VS Code**.
2. Apri il terminale (**PowerShell**).
3. Digita `opencode` e premi **Invio**.
4. Crea un nuovo branch:
   - nella barra di stato in basso a sinistra, clicca sul nome del branch attuale;
   - seleziona **main**;
   - clicca di nuovo e scegli **Create new branch**;
   - assegna un nome che descriva il lavoro (es. `feat/nuovo-evento`) e premi **Invio**.
5. Descrivi a parole le modifiche che vuoi apportare.
6. Apri un **secondo terminale** ed esegui:

   ```bash
   npm run dev
   ```

7. Apri il browser su **http://localhost:4321** e controlla le modifiche.
8. Se qualcosa non ti piace, torna su opencode e chiedi di modificarlo.
9. Quando hai finito, chiedi a opencode di **aprire una pull request** (PR).
10. Chiedi a opencode di **controllare lo stato della PR** e di correggere gli eventuali errori.
11. Chiedi a opencode di **unire la PR a `main`** (merge).

La pubblicazione su GitHub Pages parte automaticamente dopo il merge in `main`.

> Solo la prima volta: esegui `npm install` nella cartella del progetto.
