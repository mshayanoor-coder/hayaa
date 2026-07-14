// Application Memory State Variables
let currentCurrency = 'PKR';
let netFreelanceEarnings = 0;
let totalHouseExpenses = 0;

// Configuration map containing fields for all 11 required professions
const professionFields = {
    'digital-marketing': [
        { id: 'dm-rev', label: 'Ad Campaign Retainer Revenue', type: 'number', value: 200000 },
        { id: 'dm-spend', label: 'Direct Monthly Ad Spend (Client Reimbursements)', type: 'number', value: 50000 },
        { id: 'dm-tools', label: 'Software Cost (SEMrush, Canva Pro, Mailchimp)', type: 'number', value: 15000 },
        { id: 'dm-tax', label: 'Income Tax Provision Percentage (%)', type: 'number', value: 5 }
    ],
    'tiktok-shop': [
        { id: 'ts-rev', label: 'Gross Product Sales/Revenue', type: 'number', value: 350000 },
        { id: 'ts-cogs', label: 'Cost of Goods Sold (Product Sourcing)', type: 'number', value: 120000 },
        { id: 'ts-ship', label: 'Shipping & Fulfillment Fees', type: 'number', value: 30000 },
        { id: 'ts-vat', label: 'VAT Allocation Amount', type: 'number', value: 25000 },
        { id: 'ts-comm', label: 'TikTok Platform & Affiliate Commission', type: 'number', value: 40000 },
        { id: 'ts-ad', label: 'TikTok Paid Ad Spend', type: 'number', value: 35000 }
    ],
    'video-editing': [
        { id: 've-rev', label: 'Project Contract Pricing Income', type: 'number', value: 150000 },
        { id: 've-assets', label: 'Stock Assets & Plugins Purchases', type: 'number', value: 10000 },
        { id: 've-render', label: 'Cloud Rendering/Storage Subscriptions', type: 'number', value: 8000 },
        { id: 've-tax', label: 'Estimated Income Tax Percentage (%)', type: 'number', value: 5 }
    ],
    'audio-editing': [
        { id: 'ae-rate', label: 'Rate Per Minute of Audio Track', type: 'number', value: 500 },
        { id: 'ae-mins', label: 'Total Minutes Processed Monthly', type: 'number', value: 300 },
        { id: 'ae-plugins', label: 'DAW Plugins & Software Subscriptions', type: 'number', value: 12000 },
        { id: 'ae-tax', label: 'Tax Reserves (%)', type: 'number', value: 5 }
    ],
    'graphic-design': [
        { id: 'gd-rev', label: 'Design Asset & Logo Project Revenue', type: 'number', value: 95000 },
        { id: 'gd-adobe', label: 'Adobe Creative Cloud Subscription', type: 'number', value: 16000 },
        { id: 'gd-fonts', label: 'Commercial Fonts & Licensing Assets', type: 'number', value: 5000 },
        { id: 'gd-tax', label: 'Tax Provision (%)', type: 'number', value: 2 }
    ],
    'content-writing': [
        { id: 'cw-words', label: 'Total Words Formulated Monthly', type: 'number', value: 40000 },
        { id: 'cw-rate', label: 'Rate Earned Per Word', type: 'number', value: 2.5 },
        { id: 'cw-ai', label: 'AI Assistance Subscriptions (Grammarly, ChatGPT Plus)', type: 'number', value: 11000 },
        { id: 'cw-tax', label: 'Tax Allocation (%)', type: 'number', value: 2 }
    ],
    'social-media': [
        { id: 'sm-rev', label: 'Retainer Retribution Fees Collected', type: 'number', value: 180000 },
        { id: 'sm-tools', label: 'Scheduling Matrix Tools (Buffer, Hootsuite)', type: 'number', value: 14000 },
        { id: 'sm-design', label: 'Outsourced Content Creation Graphics Help', type: 'number', value: 25000 },
        { id: 'sm-tax', label: 'Tax Component (%)', type: 'number', value: 5 }
    ],
    'web-dev': [
        { id: 'wd-rev', label: 'System Development Contracts Revenue', type: 'number', value: 400000 },
        { id: 'wd-host', label: 'Premium Hosting, API Access, Domain Overhead', type: 'number', value: 35000 },
        { id: 'wd-templates', label: 'Purchased Boilerplates & UI Theme Kits', type: 'number', value: 15000 },
        { id: 'wd-tax', label: 'Tax Burden Fraction (%)', type: 'number', value: 7 }
    ],
    'photography': [
        { id: 'ph-gigs', label: 'Event Bookings Base Earnings', type: 'number', value: 250000 },
        { id: 'ph-rent', label: 'Studio Room & Heavy Lens Equipment Rentals', type: 'number', value: 45000 },
        { id: 'ph-travel', label: 'Field Transport & Logistics Expense', type: 'number', value: 15000 },
        { id: 'ph-tax', label: 'Tax Fractionation (%)', type: 'number', value: 5 }
    ],
    'e-commerce': [
        { id: 'ec-sales', label: 'Storefront Direct Purchase Remittances', type: 'number', value: 600000 },
        { id: 'ec-cogs', label: 'Inventory Wholesale Sourcing Expenses', type: 'number', value: 300000 },
        { id: 'ec-gate', label: 'Payment Gateway Processing Commissions', type: 'number', value: 18000 },
        { id: 'ec-ads', label: 'Performance Retargeting Ad Costs', type: 'number', value: 70000 }
    ],
    'seo': [
        { id: 'seo-rev', label: 'Monthly Retainer Optimization Inflow', type: 'number', value: 220000 },
        { id: 'seo-stack', label: 'Premium Subscriptions (Ahrefs, Screaming Frog)', type: 'number', value: 40000 },
        { id: 'seo-links', label: 'Paid Backlink Authority Acquisition Costs', type: 'number', value: 50000 },
        { id: 'seo-tax', label: 'Assessed Tax Percentage (%)', type: 'number', value: 5 }
    ]
};

// Application Flow Tab Initialization switcher
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    
    document.getElementById(tabId).classList.add('active');
    event.currentTarget.classList.add('active');
    
    if (tabId === 'dashboard') { updateDashboardView(); }
}

function updateCurrencySymbol() {
    currentCurrency = document.getElementById('global-currency').value;
    document.querySelectorAll('.curr-sym').forEach(el => {
        if(currentCurrency === 'PKR') el.innerText = '₨';
        else if(currentCurrency === 'GBP') el.innerText = '£';
        else if(currentCurrency === 'USD') el.innerText = '$';
        else if(currentCurrency === 'EUR') el.innerText = '€';
        else if(currentCurrency === 'AED') el.innerText = 'د.إ';
    });
    calculateProfessionEarnings();
    calculateHouseExpenses();
    calculateComparison();
    syncInvoiceLivePreview();
}

// Injects custom form fields into document on dropdown select change
function switchProfession() {
    const prof = document.getElementById('profession-select').value;
    const container = document.getElementById('dynamic-inputs');
    container.innerHTML = '';
    
    professionFields[prof].forEach(field => {
        const div = document.createElement('div');
        div.className = 'form-group';
        div.innerHTML = `
            <label for="${field.id}">${field.label}:</label>
            <input type="${field.type}" id="${field.id}" value="${field.value}">
        `;
        container.appendChild(div);
    });
    calculateProfessionEarnings();
}

// Business Calculations Architecture Engine
function calculateProfessionEarnings() {
    const prof = document.getElementById('profession-select').value;
    let gross = 0; let deductions = 0; let tax = 0; let net = 0;

    const getVal = (id) => parseFloat(document.getElementById(id)?.value) || 0;

    if (prof === 'digital-marketing') {
        gross = getVal('dm-rev');
        deductions = getVal('dm-spend') + getVal('dm-tools');
        tax = (gross - deductions) * (getVal('dm-tax') / 100);
    } else if (prof === 'tiktok-shop') {
        gross = getVal('ts-rev');
        deductions = getVal('ts-cogs') + getVal('ts-ship') + getVal('ts-vat') + getVal('ts-comm') + getVal('ts-ad');
        tax = 0; 
    } else if (prof === 'video-editing') {
        gross = getVal('ve-rev');
        deductions = getVal('ve-assets') + getVal('ve-render');
        tax = (gross - deductions) * (getVal('ve-tax') / 100);
    } else if (prof === 'audio-editing') {
        gross = getVal('ae-rate') * getVal('ae-mins');
        deductions = getVal('ae-plugins');
        tax = (gross - deductions) * (getVal('ae-tax') / 100);
    } else if (prof === 'graphic-design') {
        gross = getVal('gd-rev');
        deductions = getVal('gd-adobe') + getVal('gd-fonts');
        tax = (gross - deductions) * (getVal('gd-tax') / 100);
    } else if (prof === 'content-writing') {
        gross = getVal('cw-words') * getVal('cw-rate');
        deductions = getVal('cw-ai');
        tax = (gross - deductions) * (getVal('cw-tax') / 100);
    } else if (prof === 'social-media') {
        gross = getVal('sm-rev');
        deductions = getVal('sm-tools') + getVal('sm-design');
        tax = (gross - deductions) * (getVal('sm-tax') / 100);
    } else if (prof === 'web-dev') {
        gross = getVal('wd-rev');
        deductions = getVal('wd-host') + getVal('wd-templates');
        tax = (gross - deductions) * (getVal('wd-tax') / 100);
    } else if (prof === 'photography') {
        gross = getVal('ph-gigs');
        deductions = getVal('ph-rent') + getVal('ph-travel');
        tax = (gross - deductions) * (getVal('ph-tax') / 100);
    } else if (prof === 'e-commerce') {
        gross = getVal('ec-sales');
        deductions = getVal('ec-cogs') + getVal('ec-gate') + getVal('ec-ads');
        tax = 0;
    } else if (prof === 'seo') {
        gross = getVal('seo-rev');
        deductions = getVal('seo-stack') + getVal('seo-links');
        tax = (gross - deductions) * (getVal('seo-tax') / 100);
    }

    if(tax < 0) tax = 0;
    net = gross - deductions - tax;
    netFreelanceEarnings = net;

    document.getElementById('res-gross').innerText = gross.toFixed(2);
    document.getElementById('res-deductions').innerText = deductions.toFixed(2);
    document.getElementById('res-tax').innerText = tax.toFixed(2);
    document.getElementById('res-net').innerText = net.toFixed(2);
}

// Personal House Expenses Engine Module
function calculateHouseExpenses() {
    const categories = ['housing', 'utilities', 'dailylife', 'health', 'education', 'family', 'savings'];
    let sum = 0;
    categories.forEach(cat => {
        sum += parseFloat(document.getElementById(`exp-${cat}`).value) || 0;
    });
    totalHouseExpenses = sum;
    document.getElementById('exp-total-val').innerText = sum.toFixed(2);
}

// Marketplace Comparison Analytics Engine Module
function calculateComparison() {
    const val = parseFloat(document.getElementById('comp-project-val').value) || 0;
    
    const fiverrFee = val * 0.20;
    const upworkFee = val * 0.10; // Averaged sliding commission structure

    document.getElementById('comp-fiverr-fee').innerText = fiverrFee.toFixed(2);
    document.getElementById('comp-fiverr-take').innerText = (val - fiverrFee).toFixed(2);

    document.getElementById('comp-upwork-fee').innerText = upworkFee.toFixed(2);
    document.getElementById('comp-upwork-take').innerText = (val - upworkFee).toFixed(2);

    document.getElementById('comp-direct-take').innerText = val.toFixed(2);
}

// Live Invoicing Form Mirror Sync
function syncInvoiceLivePreview() {
    document.getElementById('p-seller').innerText = document.getElementById('inv-seller').value || 'Freelancer';
    document.getElementById('p-client').innerText = document.getElementById('inv-client').value || 'Client';
    document.getElementById('p-desc').innerText = document.getElementById('inv-desc').value || 'Services';
    
    const amt = parseFloat(document.getElementById('inv-amount').value) || 0;
    document.getElementById('p-amount').innerText = amt.toFixed(2);
    document.getElementById('p-total-amount').innerText = amt.toFixed(2);
    
    const dStr = document.getElementById('inv-date').value;
    document.getElementById('p-date').innerText = dStr ? dStr : new Date().toLocaleDateString();
}

function printInvoice() {
    window.print();
}

// Unified Combined Financial Dashboard Refresher
function updateDashboardView() {
    document.getElementById('dash-net-income').innerText = netFreelanceEarnings.toFixed(2);
    document.getElementById('dash-total-expenses').innerText = totalHouseExpenses.toFixed(2);
    
    const realTakehome = netFreelanceEarnings - totalHouseExpenses;
    const takehomeEl = document.getElementById('dash-real-takehome');
    takehomeEl.innerText = realTakehome.toFixed(2);
    
    if (realTakehome < 0) {
        takehomeEl.parentElement.style.color = 'var(--danger-color)';
    } else {
        takehomeEl.parentElement.style.color = 'var(--success-color)';
    }
}

// Application Lifecycle Bootstrap Entrypoint
window.onload = function() {
    // Set default invoice input date to today
    document.getElementById('inv-date').value = new Date().toISOString().substring(0, 10);
    
    // Bind change listeners to the form elements inside invoicing tab
    document.querySelectorAll('.invoice-form-side input').forEach(input => {
        input.addEventListener('input', syncInvoiceLivePreview);
    });

    // Run basic component initializations
    switchProfession();
    calculateHouseExpenses();
    calculateComparison();
    syncInvoiceLivePreview();
};