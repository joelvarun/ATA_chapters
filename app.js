// Application State
let currentAtaFilter = 'all';
let ataSearchTerm = '';

let currentAircraftFilter = 'all';
let aircraftSearchTerm = '';

// DOM Elements
const ataSearchInput = document.getElementById('searchInput');
const aircraftSearchInput = document.getElementById('aircraftSearchInput');

const chaptersContainer = document.getElementById('chaptersContainer');
const aircraftContainer = document.getElementById('aircraftContainer');

const ataFilterButtons = document.querySelectorAll('#ataFilters .filter-btn');
const aircraftFilterButtons = document.querySelectorAll('#aircraftFilters .filter-btn');

const filteredChaptersDisplay = document.getElementById('filteredChapters');
const totalChaptersDisplay = document.getElementById('totalChapters');

const filteredAircraftDisplay = document.getElementById('filteredAircraft');
const totalAircraftDisplay = document.getElementById('totalAircraft');

const navTabs = document.querySelectorAll('.nav-tab');
const viewSections = document.querySelectorAll('.view-section');

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    // Set initial totals
    totalChaptersDisplay.textContent = ataChapters.length;
    totalAircraftDisplay.textContent = aircraftData.length;

    renderChapters(ataChapters);
    renderAircraft(aircraftData);

    initializeEventListeners();
});

// Initialize Event Listeners
function initializeEventListeners() {
    // Navigation tabs
    navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            navTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Show corresponding view
            const targetId = tab.dataset.target;
            viewSections.forEach(section => {
                if(section.id === targetId) {
                    section.style.display = 'block';
                } else {
                    section.style.display = 'none';
                }
            });
        });
    });

    // ATA Search input
    ataSearchInput.addEventListener('input', (e) => {
        ataSearchTerm = e.target.value.toLowerCase();
        filterAndRenderChapters();
    });

    // Aircraft Search input
    aircraftSearchInput.addEventListener('input', (e) => {
        aircraftSearchTerm = e.target.value.toLowerCase();
        filterAndRenderAircraft();
    });

    // ATA Filter buttons
    ataFilterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            ataFilterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentAtaFilter = btn.dataset.category;
            filterAndRenderChapters();
        });
    });

    // Aircraft Filter buttons
    aircraftFilterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            aircraftFilterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentAircraftFilter = btn.dataset.category;
            filterAndRenderAircraft();
        });
    });
}

// Filter and render chapters based on current state
function filterAndRenderChapters() {
    let filtered = ataChapters;

    // Apply category filter
    if (currentAtaFilter !== 'all') {
        filtered = filtered.filter(chapter => chapter.category === currentAtaFilter);
    }

    // Apply search filter
    if (ataSearchTerm) {
        filtered = filtered.filter(chapter => {
            const searchableText = `
                ${chapter.number}
                ${chapter.name}
                ${chapter.description}
                ${chapter.examples.join(' ')}
                ${chapter.subChapters.join(' ')}
            `.toLowerCase();

            return searchableText.includes(ataSearchTerm);
        });
    }

    renderChapters(filtered);
    updateAtaStats(filtered.length);
}

// Filter and render aircraft based on current state
function filterAndRenderAircraft() {
    let filtered = aircraftData;

    // Apply category filter
    if (currentAircraftFilter !== 'all') {
        filtered = filtered.filter(aircraft => aircraft.category === currentAircraftFilter);
    }

    // Apply search filter
    if (aircraftSearchTerm) {
        filtered = filtered.filter(aircraft => {
            const searchableText = `
                ${aircraft.manufacturer}
                ${aircraft.model}
                ${aircraft.description}
                ${aircraft.variants.join(' ')}
            `.toLowerCase();

            return searchableText.includes(aircraftSearchTerm);
        });
    }

    renderAircraft(filtered);
    updateAircraftStats(filtered.length);
}

// Render chapters to the DOM
function renderChapters(chapters) {
    if (chapters.length === 0) {
        chaptersContainer.innerHTML = `
            <div class="no-results">
                <h3>No chapters found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }

    chaptersContainer.innerHTML = chapters.map(chapter => createChapterCard(chapter)).join('');
}

// Render aircraft to the DOM
function renderAircraft(aircrafts) {
    if (aircrafts.length === 0) {
        aircraftContainer.innerHTML = `
            <div class="no-results">
                <h3>No aircraft found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }

    aircraftContainer.innerHTML = aircrafts.map(aircraft => createAircraftCard(aircraft)).join('');
}

// Create a chapter card HTML
function createChapterCard(chapter) {
    return `
        <div class="chapter-card" data-chapter="${chapter.number}">
            <div class="chapter-header">
                <div class="chapter-number">ATA ${chapter.number}</div>
                <div class="chapter-title">
                    <h3>${chapter.name}</h3>
                    <span class="chapter-category">${chapter.category}</span>
                </div>
            </div>

            <div class="chapter-description">
                ${chapter.description}
            </div>

            <div class="chapter-examples">
                <h4>Examples & Applications:</h4>
                <ul>
                    ${chapter.examples.map(example => `<li>${example}</li>`).join('')}
                </ul>
            </div>

            <div class="subchapters">
                <h4>Sub-Chapters:</h4>
                <ul>
                    ${chapter.subChapters.map(sub => `<li>${sub}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;
}

// Create an aircraft card HTML
function createAircraftCard(aircraft) {
    return `
        <div class="chapter-card" data-aircraft="${aircraft.id}">
            <div class="chapter-header">
                <div class="chapter-number">${aircraft.manufacturer}</div>
                <div class="chapter-title">
                    <h3>${aircraft.model}</h3>
                    <span class="chapter-category">${aircraft.category}</span>
                </div>
            </div>

            <div class="chapter-description">
                ${aircraft.description}
            </div>

            <div class="aircraft-specs">
                <h4>Specifications:</h4>
                <ul>
                    <li><strong>Capacity:</strong> ${aircraft.capacity}</li>
                    <li><strong>Range:</strong> ${aircraft.range}</li>
                    <li><strong>Cruise Speed:</strong> ${aircraft.cruiseSpeed}</li>
                </ul>
            </div>

            <div class="subchapters">
                <h4>Variants:</h4>
                <ul>
                    ${aircraft.variants.map(variant => `<li>${variant}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;
}

// Update statistics display
function updateAtaStats(filteredCount) {
    filteredChaptersDisplay.textContent = filteredCount;
}

function updateAircraftStats(filteredCount) {
    filteredAircraftDisplay.textContent = filteredCount;
}

// Export functionality for potential future use
function exportChaptersData() {
    const dataStr = JSON.stringify(ataChapters, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ata-chapters-export.json';
    link.click();
}

// Print functionality
function printChapter(chapterNumber) {
    const chapter = ataChapters.find(ch => ch.number === chapterNumber);
    if (chapter) {
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <html>
                <head>
                    <title>ATA ${chapter.number} - ${chapter.name}</title>
                    <style>
                        body {
                            font-family: Arial, sans-serif;
                            padding: 20px;
                            max-width: 800px;
                            margin: 0 auto;
                        }
                        h1 { color: #1e40af; }
                        h2 { color: #3b82f6; margin-top: 20px; }
                        .description {
                            background: #f0f9ff;
                            padding: 15px;
                            border-left: 4px solid #3b82f6;
                            margin: 15px 0;
                        }
                        ul { line-height: 1.8; }
                        .header {
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            margin-bottom: 20px;
                            padding-bottom: 10px;
                            border-bottom: 2px solid #3b82f6;
                        }
                        .category {
                            background: #3b82f6;
                            color: white;
                            padding: 5px 15px;
                            border-radius: 5px;
                            font-size: 12px;
                            text-transform: uppercase;
                        }
                    </style>
                </head>
                <body>
                    <div class="header">
                        <h1>ATA ${chapter.number} - ${chapter.name}</h1>
                        <span class="category">${chapter.category}</span>
                    </div>

                    <div class="description">
                        <strong>Description:</strong><br>
                        ${chapter.description}
                    </div>

                    <h2>Examples & Applications</h2>
                    <ul>
                        ${chapter.examples.map(ex => `<li>${ex}</li>`).join('')}
                    </ul>

                    <h2>Sub-Chapters</h2>
                    <ul>
                        ${chapter.subChapters.map(sub => `<li>${sub}</li>`).join('')}
                    </ul>

                    <script>
                        window.onload = function() {
                            window.print();
                        }
                    </script>
                </body>
            </html>
        `);
        printWindow.document.close();
    }
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }

    // Escape to clear search
    if (e.key === 'Escape') {
        // Clear whichever search is currently visible
        const activeTab = document.querySelector('.nav-tab.active');
        if (activeTab.dataset.target === 'ata-view') {
            ataSearchInput.value = '';
            ataSearchTerm = '';
            filterAndRenderChapters();
        } else {
            aircraftSearchInput.value = '';
            aircraftSearchTerm = '';
            filterAndRenderAircraft();
        }
    }
});

// Add search suggestions/autocomplete (optional enhancement)
const searchSuggestions = [];
ataChapters.forEach(chapter => {
    searchSuggestions.push(chapter.number, chapter.name);
    chapter.examples.forEach(ex => {
        const words = ex.split(' ').filter(w => w.length > 4);
        searchSuggestions.push(...words);
    });
});

// Smooth scroll to top functionality
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Add scroll-to-top button when scrolling
let scrollButton;
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        if (!scrollButton) {
            scrollButton = document.createElement('button');
            scrollButton.innerHTML = '↑';
            scrollButton.style.cssText = `
                position: fixed;
                bottom: 30px;
                right: 30px;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                background: linear-gradient(135deg, #1e40af, #3b82f6);
                color: white;
                border: none;
                font-size: 24px;
                cursor: pointer;
                box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
                transition: all 0.3s ease;
                z-index: 1000;
            `;
            scrollButton.addEventListener('click', scrollToTop);
            scrollButton.addEventListener('mouseenter', () => {
                scrollButton.style.transform = 'scale(1.1)';
            });
            scrollButton.addEventListener('mouseleave', () => {
                scrollButton.style.transform = 'scale(1)';
            });
            document.body.appendChild(scrollButton);
        }
    } else if (scrollButton) {
        scrollButton.remove();
        scrollButton = null;
    }
});

// Console welcome message
console.log('%c Welcome to ATA Chapters Reference! ', 'background: #1e40af; color: white; font-size: 16px; padding: 10px;');
console.log('%c Available commands: ', 'color: #3b82f6; font-size: 14px; font-weight: bold;');
console.log('- exportChaptersData() : Export all chapters as JSON');
console.log('- printChapter(number) : Print specific chapter (e.g., printChapter("24"))');
console.log('- Keyboard shortcuts: Ctrl/Cmd+K (focus search), Esc (clear search)');
