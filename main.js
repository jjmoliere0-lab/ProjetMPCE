// main.js – graphiques dynamiques, animations et menu mobile
document.addEventListener('DOMContentLoaded', () => {
    // --- MENU MOBILE ---
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        // fermer après clic sur lien
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => navMenu.classList.remove('active'));
        });
    }

    // --- GRAPHIQUE INCLUSION FINANCIÈRE (barres) ---
    const ctxInclusion = document.getElementById('inclusionChart')?.getContext('2d');
    if (ctxInclusion) {
        new Chart(ctxInclusion, {
            type: 'bar',
            data: {
                labels: ['Bancarisées (comptes)', 'Autre formelle (IMF, coop.)', 'Mécanismes informels', 'Exclusion financière'],
                datasets: [{
                    label: 'MPME concernées (%)',
                    data: [14, 15, 58, 30],
                    backgroundColor: ['#2c7a6e', '#3b9b89', '#f39c12', '#e67e22'],
                    borderRadius: 10,
                    barPercentage: 0.7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: { position: 'top' },
                    tooltip: { callbacks: { label: (ctx) => `${ctx.raw}% des MPME` } }
                },
                scales: {
                    y: { beginAtZero: true, max: 70, title: { display: true, text: 'Pourcentage (%)' } }
                }
            }
        });
    }

    // --- GRAPHIQUE MOYENS DE PAIEMENT (doughnut) ---
    const ctxPayment = document.getElementById('paymentChart')?.getContext('2d');
    if (ctxPayment) {
        new Chart(ctxPayment, {
            type: 'doughnut',
            data: {
                labels: ['Paiement en espèces (Cash)', 'Débit direct', 'Chèque', 'Transfert bancaire'],
                datasets: [{
                    data: [99, 2, 1, 0.4],
                    backgroundColor: ['#1e6f5c', '#4aa68f', '#e9c46a', '#e76f51'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { label: (ctx) => `${ctx.label}: ${ctx.raw}%` } } }
            }
        });
    }

    // --- GRAPHIQUE CREDIT (pie chart) 5% bancaire, 5% autre formel, 13% informel, 77% pas de crédit ---
    const ctxCredit = document.getElementById('creditChart')?.getContext('2d');
    if (ctxCredit) {
        new Chart(ctxCredit, {
            type: 'pie',
            data: {
                labels: ['Crédit bancaire (5%)', 'Autre formel (5%)', 'Crédit informel (13%)', 'Aucun emprunt (80%)'],
                datasets: [{
                    data: [5, 5, 13, 77],
                    backgroundColor: ['#287e6e', '#46a28f', '#f4a261', '#b0c4bf'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'right' }, tooltip: { callbacks: { label: (ctx) => `${ctx.label}: ${ctx.raw}%` } } }
            }
        });
    }

    // Animation douce d'apparition sur les cartes (scroll)
    const fadeElements = document.querySelectorAll('.stat-card, .info-card, .challenge-card, .rec-item, .chart-box');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.4s ease';
        observer.observe(el);
    });

    // Ajout de contenu contextuel et note supplémentaire sur l'âge des entreprises
    const ageContext = document.querySelector('#defis .container');
    if (ageContext && !document.querySelector('.age-note')) {
        const ageDiv = document.createElement('div');
        ageDiv.className = 'insight-banner age-note';
        ageDiv.style.marginTop = '1.5rem';
        ageDiv.innerHTML = '<i class="fas fa-chart-line"></i> <strong>Cycle de vie des MPME :</strong> 49% des entreprises sont matures (≥6 ans) · 28% startups (0-2 ans) · 23% en croissance (3-5 ans).';
        ageContext.appendChild(ageDiv);
    }
    
    // Informations supplémentaires: contribution par département depuis le rapport
    const extraDiv = document.createElement('div');
    extraDiv.className = 'quote-block';
    extraDiv.style.marginTop = '0';
    extraDiv.innerHTML = '<i class="fas fa-map-marker-alt"></i> Répartition géographique : Artibonite (23%), Ouest (21%), Sud et Grand'Anse concentrent une part importante des MPME.';
    const defisSection = document.querySelector('#defis .container');
    if (defisSection && !document.querySelector('.extra-dept')) {
        extraDiv.classList.add('extra-dept');
        defisSection.appendChild(extraDiv);
    }
    
    // Lien dynamique pour la définition des MPME d’après l’enquête
    const kpiCards = document.querySelector('.stats-section .container');
    if (kpiCards && !document.querySelector('.def-micro')) {
        const noteDef = document.createElement('div');
        noteDef.className = 'insight-banner';
        noteDef.style.marginTop = '1.5rem';
        noteDef.style.background = '#fff1df';
        noteDef.innerHTML = '<i class="fas fa-info-circle"></i> <strong>Définition MPME (enquête) :</strong> Micro: ≤5 employés & CA <2,5M Gdes · Petite: 6-50 employés · Moyenne: 51-250 employés.';
        kpiCards.parentNode.insertBefore(noteDef, kpiCards.nextSibling);
    }
});