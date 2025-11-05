// Stato simulazione
const sim = {
    titolando: { tipo: 'HCl', conc: 0.1, volume: 25 },
    titolante: { tipo: 'NaOH', conc: 0.1 },
    indicatore: 'fenolftaleina',
    volumeAggiunto: 0,
    phIniziale: 0,
    phCorrente: 0,
    dataPoints: [],
    puntoEquivalenza: null,
    running: false,
    addingInterval: null
};

// Configurazione indicatori
const indicatori = {
    fenolftaleina: {
        nome: 'Fenolftaleina',
        range: [8.2, 10],
        colorAcido: 'rgba(239, 68, 68, 0.3)',
        colorBase: 'rgba(236, 72, 153, 0.8)',
        viraggio: 'Incolore → Rosa (pH 8.2-10)'
    },
    metilarancio: {
        nome: 'Metilarancio',
        range: [3.1, 4.4],
        colorAcido: 'rgba(239, 68, 68, 0.7)',
        colorBase: 'rgba(251, 191, 36, 0.7)',
        viraggio: 'Rosso → Giallo (pH 3.1-4.4)'
    },
    'blu-bromotimolo': {
        nome: 'Blu di bromotimolo',
        range: [6.0, 7.6],
        colorAcido: 'rgba(251, 191, 36, 0.6)',
        colorBase: 'rgba(59, 130, 246, 0.7)',
        viraggio: 'Giallo → Blu (pH 6.0-7.6)'
    }
};

// Canvas per grafico
let canvas, ctx;

// Inizializzazione
document.addEventListener('DOMContentLoaded', function() {
    canvas = document.getElementById('titolazione-chart');
    if (canvas) {
        ctx = canvas.getContext('2d');
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }

    // Update indicator info
    document.getElementById('indicatoreTipo').addEventListener('change', updateIndicatorInfo);
    updateIndicatorInfo();
});

function updateIndicatorInfo() {
    const tipo = document.getElementById('indicatoreTipo').value;
    const info = indicatori[tipo];
    document.getElementById('indicatorInfo').innerHTML = `
        <strong>Viraggio:</strong> ${info.viraggio}
    `;
}

// Carica esempio classico
function caricaEsempio() {
    document.getElementById('titolandoTipo').value = 'HCl';
    document.getElementById('concentrazioneTitolando').value = '0.1';
    document.getElementById('volumeTitolando').value = '25';
    document.getElementById('titolanteTipo').value = 'NaOH';
    document.getElementById('concentrazioneTitolante').value = '0.1';
    document.getElementById('indicatoreTipo').value = 'fenolftaleina';
    updateIndicatorInfo();
    alert('✅ Esempio caricato: Titolazione di 25 mL di HCl 0.1M con NaOH 0.1M');
}

// Avvia esperimento
function avviaEsperimento() {
    // Leggi configurazione
    sim.titolando = {
        tipo: document.getElementById('titolandoTipo').value,
        conc: parseFloat(document.getElementById('concentrazioneTitolando').value),
        volume: parseFloat(document.getElementById('volumeTitolando').value)
    };

    sim.titolante = {
        tipo: document.getElementById('titolanteTipo').value,
        conc: parseFloat(document.getElementById('concentrazioneTitolante').value)
    };

    sim.indicatore = document.getElementById('indicatoreTipo').value;

    // Valida input
    if (sim.titolando.conc <= 0 || sim.titolante.conc <= 0 || sim.titolando.volume <= 0) {
        alert('⚠️ Inserisci valori validi per concentrazioni e volumi');
        return;
    }

    // Reset stato
    sim.volumeAggiunto = 0;
    sim.dataPoints = [];
    sim.puntoEquivalenza = null;
    sim.running = true;

    // Calcola pH iniziale
    sim.phIniziale = calcolaPH(0);
    sim.phCorrente = sim.phIniziale;

    // Aggiungi primo punto
    sim.dataPoints.push({ volume: 0, pH: sim.phIniziale });

    // Mostra lab, nascondi setup
    document.getElementById('labSection').style.display = 'block';
    document.querySelector('.setup-section').style.display = 'none';
    document.getElementById('resultsSection').style.display = 'none';

    // Aggiorna visualizzazione
    updateVisualization();
    drawGraph();

    // Update data
    document.getElementById('phIniziale').textContent = sim.phIniziale.toFixed(2);
    document.getElementById('phCorrente').textContent = sim.phCorrente.toFixed(2);
}

// Calcola pH in base al volume aggiunto
function calcolaPH(volumeAggiunto) {
    const V_acid = sim.titolando.volume / 1000; // L
    const V_base = volumeAggiunto / 1000; // L
    const V_tot = V_acid + V_base;

    const n_acid = sim.titolando.conc * V_acid; // moli iniziali
    const n_base = sim.titolante.conc * V_base; // moli aggiunte

    // Determina se titolazione acido-base o base-acido
    const isAcidTitration = isAcid(sim.titolando.tipo);

    if (isAcidTitration) {
        // Titolazione acido con base
        const n_remaining = n_acid - n_base;

        if (n_remaining > 1e-10) {
            // Eccesso di acido
            const H_conc = n_remaining / V_tot;
            return -Math.log10(H_conc);
        } else if (n_remaining < -1e-10) {
            // Eccesso di base
            const OH_conc = Math.abs(n_remaining) / V_tot;
            const pOH = -Math.log10(OH_conc);
            return 14 - pOH;
        } else {
            // Punto di equivalenza
            return 7.0; // Semplificato
        }
    } else {
        // Titolazione base con acido
        const n_remaining = n_acid - n_base;

        if (n_remaining > 1e-10) {
            // Eccesso di base
            const OH_conc = n_remaining / V_tot;
            const pOH = -Math.log10(OH_conc);
            return 14 - pOH;
        } else if (n_remaining < -1e-10) {
            // Eccesso di acido
            const H_conc = Math.abs(n_remaining) / V_tot;
            return -Math.log10(H_conc);
        } else {
            return 7.0;
        }
    }
}

function isAcid(tipo) {
    return ['HCl', 'H2SO4', 'CH3COOH'].includes(tipo);
}

// Aggiungi goccia
function startAddingDrop() {
    if (!sim.running) return;
    sim.addingInterval = setInterval(() => {
        addVolume(0.1);
    }, 100);
}

function stopAddingDrop() {
    if (sim.addingInterval) {
        clearInterval(sim.addingInterval);
        sim.addingInterval = null;
    }
}

function addVolume(ml) {
    if (!sim.running) return;

    sim.volumeAggiunto += ml;
    sim.phCorrente = calcolaPH(sim.volumeAggiunto);

    // Aggiungi punto al grafico
    sim.dataPoints.push({ volume: sim.volumeAggiunto, pH: sim.phCorrente });

    // Verifica punto equivalenza
    if (!sim.puntoEquivalenza && Math.abs(sim.phCorrente - 7) < 0.3) {
        sim.puntoEquivalenza = {
            volume: sim.volumeAggiunto,
            pH: sim.phCorrente
        };
        showEquivalenceAlert();
    }

    // Aggiorna visualizzazione
    updateVisualization();
    drawGraph();
}

// Aggiorna visualizzazione buretta e becher
function updateVisualization() {
    // Update buretta liquid level
    const burettaLiquid = document.getElementById('burettaLiquid');
    const percentUsed = (sim.volumeAggiunto / 50) * 100;
    burettaLiquid.style.height = Math.max(0, 100 - percentUsed) + '%';

    // Update becher liquid level and color
    const becherLiquid = document.getElementById('becherLiquid');
    const totalVolume = sim.titolando.volume + sim.volumeAggiunto;
    const becherPercent = Math.min((totalVolume / 250) * 100, 90);
    becherLiquid.style.height = becherPercent + '%';

    // Change color based on pH and indicator
    const indicador = indicatori[sim.indicatore];
    let color;

    if (sim.phCorrente < indicador.range[0]) {
        color = indicador.colorAcido;
    } else if (sim.phCorrente > indicador.range[1]) {
        color = indicador.colorBase;
    } else {
        // Transizione
        const ratio = (sim.phCorrente - indicador.range[0]) / (indicador.range[1] - indicador.range[0]);
        color = interpolateColor(indicador.colorAcido, indicador.colorBase, ratio);
    }

    becherLiquid.style.backgroundColor = color;

    // Update displays
    document.getElementById('volumeErogato').textContent = sim.volumeAggiunto.toFixed(2);
    document.getElementById('phValue').textContent = sim.phCorrente.toFixed(2);
    document.getElementById('phCorrente').textContent = sim.phCorrente.toFixed(2);
    document.getElementById('volAggiunto').textContent = sim.volumeAggiunto.toFixed(1);

    if (sim.puntoEquivalenza) {
        document.getElementById('puntoEquiv').textContent = 
            `${sim.puntoEquivalenza.volume.toFixed(2)} mL (pH ${sim.puntoEquivalenza.pH.toFixed(2)})`;
    }
}

// Interpola colori
function interpolateColor(color1, color2, ratio) {
    // Semplificazione: ritorna colore finale se ratio > 0.5
    return ratio > 0.5 ? color2 : color1;
}

// Disegna grafico
function drawGraph() {
    if (!ctx) return;

    // Clear
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Assi
    const padding = 60;
    const graphWidth = canvas.width - 2 * padding;
    const graphHeight = canvas.height - 2 * padding;

    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();

    // Labels
    ctx.fillStyle = '#94a3b8';
    ctx.font = '14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Volume titolante (mL)', canvas.width / 2, canvas.height - 20);

    ctx.save();
    ctx.translate(20, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('pH', 0, 0);
    ctx.restore();

    // Scale labels
    ctx.textAlign = 'right';
    for (let pH = 0; pH <= 14; pH += 2) {
        const y = canvas.height - padding - (pH / 14) * graphHeight;
        ctx.fillText(pH, padding - 10, y + 5);

        // Grid line
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(canvas.width - padding, y);
        ctx.stroke();
    }

    // Plot data
    if (sim.dataPoints.length < 2) return;

    const maxVolume = Math.max(sim.volumeAggiunto + 5, 30);

    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 3;
    ctx.beginPath();

    sim.dataPoints.forEach((point, i) => {
        const x = padding + (point.volume / maxVolume) * graphWidth;
        const y = canvas.height - padding - (point.pH / 14) * graphHeight;

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();

    // Punto corrente
    const lastPoint = sim.dataPoints[sim.dataPoints.length - 1];
    const x = padding + (lastPoint.volume / maxVolume) * graphWidth;
    const y = canvas.height - padding - (lastPoint.pH / 14) * graphHeight;

    ctx.fillStyle = '#3b82f6';
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();

    // Punto equivalenza
    if (sim.puntoEquivalenza) {
        const ex = padding + (sim.puntoEquivalenza.volume / maxVolume) * graphWidth;
        const ey = canvas.height - padding - (sim.puntoEquivalenza.pH / 14) * graphHeight;

        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(ex, canvas.height - padding);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(ex, ey, 7, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Mostra alert equivalenza
function showEquivalenceAlert() {
    const alert = document.getElementById('equivalenceAlert');
    const volTeorico = (sim.titolando.conc * sim.titolando.volume) / sim.titolante.conc;
    const errore = Math.abs((sim.puntoEquivalenza.volume - volTeorico) / volTeorico * 100);

    document.getElementById('equivalenceMessage').innerHTML = `
        Volume teorico: ${volTeorico.toFixed(2)} mL<br>
        Volume sperimentale: ${sim.puntoEquivalenza.volume.toFixed(2)} mL<br>
        Errore: ${errore.toFixed(1)}%
    `;

    alert.style.display = 'block';

    // Mostra risultati
    setTimeout(() => {
        showResults();
    }, 2000);
}

// Mostra risultati finali
function showResults() {
    const volTeorico = (sim.titolando.conc * sim.titolando.volume) / sim.titolante.conc;
    const concentrazioneCalc = (sim.titolante.conc * sim.volumeAggiunto) / sim.titolando.volume;
    const errore = Math.abs((concentrazioneCalc - sim.titolando.conc) / sim.titolando.conc * 100);

    document.getElementById('concentrazioneCalcolata').textContent = 
        `${concentrazioneCalc.toFixed(4)} M`;
    document.getElementById('volEquivalenza').textContent = 
        sim.puntoEquivalenza ? sim.puntoEquivalenza.volume.toFixed(2) : '--';
    document.getElementById('phEquivalenza').textContent = 
        sim.puntoEquivalenza ? sim.puntoEquivalenza.pH.toFixed(2) : '--';
    document.getElementById('errorePercent').textContent = errore.toFixed(2) + '%';

    let valutazione;
    if (errore < 1) valutazione = '🌟 Eccellente';
    else if (errore < 3) valutazione = '✅ Buono';
    else if (errore < 5) valutazione = '👍 Accettabile';
    else valutazione = '⚠️ Da migliorare';

    document.getElementById('valutazione').textContent = valutazione;

    document.getElementById('resultsSection').style.display = 'block';
    sim.running = false;
}

// Reset esperimento
function resetEsperimento() {
    if (confirm('Vuoi resettare l\'esperimento corrente?')) {
        sim.volumeAggiunto = 0;
        sim.dataPoints = [];
        sim.puntoEquivalenza = null;
        sim.phCorrente = sim.phIniziale;

        document.getElementById('equivalenceAlert').style.display = 'none';
        updateVisualization();
        drawGraph();
    }
}

// Nuovo esperimento
function nuovoEsperimento() {
    document.getElementById('labSection').style.display = 'none';
    document.getElementById('resultsSection').style.display = 'none';
    document.querySelector('.setup-section').style.display = 'block';

    sim.running = false;
    sim.dataPoints = [];
    sim.volumeAggiunto = 0;
    sim.puntoEquivalenza = null;
}

// Resize canvas
window.addEventListener('resize', () => {
    if (canvas) {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        drawGraph();
    }
});
