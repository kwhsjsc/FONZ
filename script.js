// ============================================
// Fonz Investment Website - JavaScript
// ============================================

// Investment Plans Data
const plans = [
    { name: "100", points: "23,750", dinar: "25,000", profit: "3,000" },
    { name: "400", points: "95,000", dinar: "100,000", profit: "12,000" },
    { name: "2,000", points: "475,000", dinar: "500,000", profit: "60,000" },
    { name: "3,000", points: "712,500", dinar: "750,000", profit: "90,000" },
    { name: "4,000", points: "950,000", dinar: "1,000,000", profit: "120,000" },
    { name: "12,000", points: "2,850,000", dinar: "3,000,000", profit: "360,000" },
    { name: "20,000", points: "4,750,000", dinar: "5,000,000", profit: "600,000" },
    { name: "40,000", points: "9,500,000", dinar: "10,000,000", profit: "1,200,000" },
    { name: "80,000", points: "19,000,000", dinar: "20,000,000", profit: "2,400,000" },
    { name: "120,000", points: "28,500,000", dinar: "30,000,000", profit: "3,600,000" }
];

// Function to create a plan card
function createPlanCard(plan) {
    const card = document.createElement('div');
    card.className = 'plan-card';
    card.innerHTML = `
        <div class="plan-title">${plan.name}</div>
        
        <div class="plan-field">
            <span class="plan-label">السعر بالنقاط</span>
            <div class="plan-value">${plan.points}</div>
        </div>
        
        <div class="plan-field">
            <span class="plan-label">السعر بالدينار</span>
            <div class="plan-value">${plan.dinar}</div>
        </div>
        
        <div class="plan-field">
            <span class="plan-label">الربح الشهري</span>
            <div class="plan-value">${plan.profit}</div>
        </div>
    `;
    return card;
}

// Function to render all plans
function renderPlans() {
    const container = document.getElementById('plansContainer');
    
    if (!container) {
        console.error('Plans container not found');
        return;
    }
    
    // Clear existing content
    container.innerHTML = '';
    
    // Add each plan
    plans.forEach(plan => {
        const card = createPlanCard(plan);
        container.appendChild(card);
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    renderPlans();
    
    // Add smooth scroll behavior for links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    console.log('Fonz Investment Website loaded successfully');
});

// Optional: Add keyboard navigation
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        // Close any open modals or menus if needed
        console.log('Escape key pressed');
    }
});

// Optional: Track scroll position
let lastScrollTop = 0;
window.addEventListener('scroll', function() {
    let currentScroll = window.pageYOffset || document.documentElement.scrollTop;
    
    if (currentScroll > lastScrollTop) {
        // Scrolling down
    } else {
        // Scrolling up
    }
    
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
});
