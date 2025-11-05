# 🧪 Simulatore Laboratorio Virtuale - Titolazione Acido-Base

**Laboratorio di chimica nel browser!** Simulatore interattivo completo di titolazione acido-base con animazioni fluide, grafico pH in tempo reale, cambio colore dell'indicatore e calcolo automatico del punto di equivalenza. L'esperimento più importante per ogni studente di chimica, ora disponibile 24/7 senza materiali o rischi.

## ✨ Funzionalità Principali

### 🔬 Simulazione Realistica
- **Buretta virtuale animata** - Eroga titolante con effetto liquido realistico
- **Becher con scala graduata** - Visualizza il volume totale della soluzione
- **pH-metro digitale** - Mostra pH corrente con 2 decimali di precisione
- **Cambio colore indicatore** - Transizione realistica al punto di viraggio
- **Grafico pH dinamico** - Si disegna in tempo reale durante la titolazione

### ⚙️ Configurazione Completa
**Soluzione da titolare:**
- HCl - Acido cloridrico (forte)
- H₂SO₄ - Acido solforico (forte)
- CH₃COOH - Acido acetico (debole)
- NaOH - Idrossido di sodio (base forte)
- Concentrazione: 0.01-1.0 M
- Volume: 10-100 mL

**Titolante:**
- NaOH - Idrossido di sodio (base forte)
- KOH - Idrossido di potassio (base forte)
- HCl - Acido cloridrico (forte)
- Concentrazione: 0.01-1.0 M

**Indicatori:**
- **Fenolftaleina** - Viraggio pH 8.2-10 (Incolore → Rosa)
- **Metilarancio** - Viraggio pH 3.1-4.4 (Rosso → Giallo)
- **Blu di bromotimolo** - Viraggio pH 6.0-7.6 (Giallo → Blu)

### 💧 Controlli Titolazione
- **Goccia singola** - Tieni premuto per aggiungere 0.1 mL/s (controllo preciso)
- **+1 mL** - Aggiunta rapida per fase iniziale
- **+5 mL** - Aggiunta molto rapida per esperimenti veloci
- **Reset** - Ricomincia esperimento senza perdere configurazione

### 📊 Dati in Tempo Reale
- **pH Iniziale** - Calcolato automaticamente dalla concentrazione
- **pH Corrente** - Aggiornato ad ogni aggiunta
- **Volume Aggiunto** - Tracciamento preciso del titolante
- **Punto Equivalenza** - Rilevamento automatico (pH ≈ 7)

### 📈 Grafico Curva di Titolazione
- **Assi calibrati** - Volume (0-50 mL) vs pH (0-14)
- **Linea blu** - Curva di titolazione completa
- **Punto arancione** - Punto di equivalenza evidenziato
- **Griglia** - Per lettura facilitata
- **Dinamico** - Si aggiorna in tempo reale

### 🎯 Risultati Finali
Quando raggiungi il punto di equivalenza, ottieni:
- **Concentrazione calcolata** - Del titolando (incognita)
- **Volume al punto equivalenza** - Volume esatto di titolante usato
- **pH al punto equivalenza** - pH misurato
- **Errore percentuale** - Rispetto al valore teorico
- **Valutazione** - Eccellente (<1%), Buono (<3%), Accettabile (<5%)

## 📦 Struttura del Progetto

```
simulatore-laboratorio/
│
├── index.html      # Interfaccia laboratorio completa
├── style.css       # Design strumentazione realistica
├── script.js       # Logica titolazione + calcoli pH
└── README.md       # Documentazione
```

## 🚀 Come Usare

### Installazione Locale
1. Scarica tutti i file
2. Apri `index.html` nel browser
3. Configura e inizia a titolare!

### Esperimento Classico (Esempio)

**Obiettivo:** Determinare la concentrazione di HCl incognito

**Procedura:**
1. **Configurazione:**
   - Soluzione da titolare: HCl, 0.1M, 25 mL
   - Titolante: NaOH, 0.1M
   - Indicatore: Fenolftaleina
   - Clicca "🔬 Avvia Esperimento"

2. **Titolazione:**
   - Aggiungi NaOH goccia a goccia (tieni premuto 💧)
   - Osserva il grafico pH che sale
   - Osserva il becher (inizialmente incolore)
   - Vicino al punto eq. (pH ~7), rallenta

3. **Punto di Equivalenza:**
   - Il becher diventa ROSA (viraggio fenolftaleina)
   - pH ≈ 7
   - Alert automatico: "⚠️ PUNTO DI EQUIVALENZA RAGGIUNTO!"
   - Leggi volume erogato: ~25 mL

4. **Risultati:**
   - Concentrazione calcolata: 0.1000 M ✅
   - Errore: < 1% → Eccellente! 🌟

## 🎓 Utilizzo Didattico

### Per Studenti
- **Pratica illimitata** - Ripeti esperimento infinite volte
- **Nessun spreco** - Reagenti virtuali, zero costi
- **Sicuro** - Niente acidi o basi reali da maneggiare
- **Comprensione visuale** - Vedi cosa succede al pH
- **Preparazione esami** - Studia curva titolazione

### Per Insegnanti
- **Dimostrazioni in classe** - Proietta e spiega in diretta
- **Lab virtuale** - Quando non hai accesso a laboratorio fisico
- **Compiti interattivi** - Assegna esperimenti da fare a casa
- **Verifica comprensione** - Chiedi di predire risultati
- **Risparmio tempo** - Setup istantaneo, no pulizia

### Argomenti Coperti
- Titolazione acido-base
- Curve di titolazione
- Punto di equivalenza vs punto di viraggio
- Scelta dell'indicatore corretto
- Calcoli stechiometrici
- Equazione: \( n_1V_1 = n_2V_2 \)
- pH e forza acidi/basi
- Equilibri chimici

## 🧮 Calcoli Implementati

### pH Durante Titolazione

**Prima del punto equivalenza (eccesso acido):**
```
pH = -log₁₀[H⁺]
[H⁺] = (n_acido_iniziale - n_base_aggiunta) / V_totale
```

**Al punto equivalenza:**
```
pH = 7 (per acido forte + base forte)
pH ≠ 7 (per acido debole o base debole)
```

**Dopo il punto equivalenza (eccesso base):**
```
pOH = -log₁₀[OH⁻]
[OH⁻] = (n_base_aggiunta - n_acido_iniziale) / V_totale
pH = 14 - pOH
```

### Concentrazione Incognita

```
n_acido = n_base (al punto equivalenza)
C_acido × V_acido = C_base × V_base
C_acido = (C_base × V_base) / V_acido
```

**Esempio:**
- V_acido = 25 mL
- C_base = 0.1 M
- V_base (equivalenza) = 25 mL
- C_acido = (0.1 × 25) / 25 = 0.1 M ✅

## 🎨 Design e UX

### Strumentazione Realistica
- **Buretta** - Tubo graduato con liquido blu animato
- **Becher** - Contenitore trasparente con scala
- **pH-metro** - Display digitale con sfondo blu
- **Colori realistici** - Rosso (acido) → Rosa/Giallo/Blu (base)

### Animazioni Fluide
- Livello liquido buretta che scende
- Livello liquido becher che sale
- Cambio colore graduale dell'indicatore
- Grafico che si disegna in tempo reale
- Alert animato al punto equivalenza

### Feedback Visivo
- pH-metro con numeri grandi e chiari
- Volume erogato sempre visibile
- Colore becher che cambia
- Punto equivalenza sul grafico (arancione)
- Alert con pulsazione

## 💻 Tecnologie

- **HTML5 Canvas** - Per grafico pH dinamico
- **CSS3 Animations** - Per effetti liquido
- **JavaScript Vanilla** - Calcoli pH e logica
- **Responsive Design** - Funziona su tutti i dispositivi

## 🔬 Esperimenti Disponibili

### 1. Acido Forte + Base Forte
**Setup:** HCl 0.1M (25 mL) + NaOH 0.1M
- pH iniziale: ~1
- pH equivalenza: 7
- Salto pH: Ripido (pH 3 → 11)
- Indicatore: Fenolftaleina o Blu Bromotimolo

### 2. Acido Debole + Base Forte
**Setup:** CH₃COOH 0.1M (25 mL) + NaOH 0.1M
- pH iniziale: ~2.9
- pH equivalenza: ~8.7
- Salto pH: Meno ripido
- Indicatore: Fenolftaleina (migliore)

### 3. Base Forte + Acido Forte
**Setup:** NaOH 0.1M (25 mL) + HCl 0.1M
- pH iniziale: ~13
- pH equivalenza: 7
- Salto pH: Ripido (pH 11 → 3)
- Indicatore: Metilarancio

## 📊 Interpretazione Curva

**Forma curva tipica:**
```
pH 14 |           
      |        ___---
      |      _/
   10 |     /  ← Punto equivalenza
      |    /
    7 |   * ← Salto pH
      |  /
    3 | /
      |/___________
    0 +-------------
      0    25    50 mL
```

**Zone importanti:**
1. **Zona iniziale** - pH basso/alto (acido/base pura)
2. **Zona buffer** - Prima dell'equivalenza (pH cambia lentamente)
3. **Salto pH** - Vicino all'equivalenza (pH cambia rapidamente)
4. **Zona finale** - Dopo equivalenza (eccesso titolante)

## 🎯 Obiettivi di Apprendimento

Dopo aver usato il simulatore, dovresti saper:

✅ Eseguire una titolazione correttamente
✅ Leggere e interpretare curve di titolazione
✅ Identificare il punto di equivalenza
✅ Scegliere l'indicatore appropriato
✅ Calcolare concentrazioni incognite
✅ Capire la differenza tra acidi/basi forti e deboli
✅ Predire la forma della curva di titolazione
✅ Calcolare errori sperimentali

## 📱 Compatibilità

- ✅ Chrome / Edge (90+)
- ✅ Firefox (88+)
- ✅ Safari (14+)
- ✅ Opera (76+)
- ✅ Mobile (con limitazioni su touchscreen)

## 🐛 Troubleshooting

**Grafico non si aggiorna:**
- Ricarica la pagina
- Verifica che JavaScript sia abilitato

**Colore non cambia:**
- Controlla di aver scelto indicatore corretto
- pH deve essere nel range di viraggio

**Punto equivalenza non rilevato:**
- Aggiungi titolante più lentamente vicino a pH 7
- Il rilevamento è automatico entro 0.3 unità pH

## 🤝 Contributi

Idee per miglioramenti:
- Aggiungere più acidi/basi (deboli, poliprotici)
- Implementare tamponi
- Aggiungere errori sperimentali realistici
- Export dati in CSV
- Tutorial interattivo step-by-step

## 📝 Licenza

Progetto open source sotto licenza MIT.

## 👨‍💻 Autore

Parte della **ChemTools Suite** - 7 app complete per chimica.

**Altre app della suite:**
1. Tavola Periodica Interattiva
2. Convertitore Unità Chimiche
3. Bilanciatore Equazioni
4. Calcolatore Stechiometrico
5. Molecular Dynamics Visualizer
6. Nomenclatura IUPAC
7. **Simulatore Laboratorio** ← SEI QUI

## 📖 Risorse Aggiuntive

### Titolazioni
- [Khan Academy - Titrations](https://www.khanacademy.org/science/chemistry/acid-base) - Video tutorial
- [ChemCollective VLabs](https://chemcollective.org/vlabs) - Altri lab virtuali

### Calcoli pH
- [pH Calculator](https://www.physiologyweb.com/calculators/ph_calculator.html) - Verifica calcoli
- [NIST pH Standards](https://www.nist.gov/pml/ph-and-conductivity) - Valori di riferimento

---

⭐ Se questo progetto ti è utile, lascia una stella su GitHub!

🧪 Buone titolazioni virtuali! 📊

## 💡 Vantaggi del Lab Virtuale

**vs Lab Reale:**
- ✅ Zero costi (no reagenti)
- ✅ Zero rischi (no ustioni/intossicazioni)
- ✅ Zero sprechi (ambiente)
- ✅ Disponibile 24/7
- ✅ Ripetibile infinite volte
- ✅ Risultati immediati
- ✅ Feedback istantaneo

**Limiti:**
- ❌ Non sostituisce esperienza pratica
- ❌ Non insegna tecnica manuale
- ❌ Non mostra errori realistici (bolle, schizzi...)

**Ideale per:** Preparazione prima del lab reale, ripasso dopo, pratica extra, studenti senza accesso a laboratorio.
