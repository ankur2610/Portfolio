/* Immersive interactive script */

// Intersection Observer for reveal animations
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
        // If metric card – start counters
        if (entry.target.classList.contains('metric-card')) {
          startCounter(entry.target);
        }
        // If journey-place – start achievement counters
        if (entry.target.classList.contains('journey-place')) {
          initAchievements(entry.target);
        }
        // Spotlight bar growth
        if (entry.target.classList.contains('spotlight-content')) {
          startFounderCounters();
        }
      }
    });
  },
  { threshold: 0.25 }
);

// Initial setup on DOMContentLoaded
window.addEventListener('DOMContentLoaded', () => {
  const revealables = document.querySelectorAll(
    '.section-title, .journey-place, .metric-card, .spotlight-content, .skills-constellation, .edge-card, .cta-content'
  );
  revealables.forEach((el) => revealObserver.observe(el));

  createSkillConstellation();
  document.documentElement.style.scrollBehavior = 'smooth';
});

/* ---------- Counter Logic ---------- */
function animateCount(el, target, suffix = '') {
  const duration = 2000;
  const frameRate = 60;
  const totalFrames = Math.round((duration / 1000) * frameRate);
  const parseTarget = parseFloat(target);
  let frame = 0;

  const counter = setInterval(() => {
    frame++;
    const progress = frame / totalFrames;
    const current = parseTarget * progress;
    el.textContent = current.toFixed(target < 10 ? 1 : 0);
    if (frame === totalFrames) {
      clearInterval(counter);
      el.textContent = target + suffix;
    }
  }, duration / totalFrames);
}

function startCounter(card) {
  const valueEl = card.querySelector('.metric-value-large');
  if (valueEl) {
    const count = valueEl.getAttribute('data-count');
    animateCount(valueEl, count);
  }

  const ringValue = card.querySelector('.ring-value');
  if (ringValue) {
    const count = ringValue.getAttribute('data-count');
    animateCount(ringValue, count);
  }
}

function initAchievements(place) {
  const achievementValues = place.querySelectorAll('.achievement-value');
  achievementValues.forEach((val) => {
    const target = val.getAttribute('data-value');
    animateCount(val, target);
  });
}

function startFounderCounters() {
  const founderNumbers = document.querySelectorAll('.founder-metric .metric-number');
  founderNumbers.forEach((num) => {
    const target = num.getAttribute('data-value');
    animateCount(num, target);
  });
}

/* ---------- Skills Constellation ---------- */
function createSkillConstellation() {
  const competencies = {
    'Logistics & Strategy': [
      'Global distribution planning',
      'Route optimization',
      'Fleet management',
      'Network design',
      'Freight consolidation'
    ],
    'Operational Excellence': [
      'Cost reduction programs',
      'Lean Six Sigma',
      'Continuous improvement',
      'KPI management',
      'Process automation'
    ],
    'Supply Chain Management': [
      '3PL/4PL management',
      'Inventory optimization',
      'Demand forecasting',
      'Contract negotiation',
      'Fulfillment operations'
    ],
    Leadership: [
      'Team leadership',
      'Supplier negotiation',
      'Client management',
      'Strategic planning',
      'Change management'
    ]
  };

  const container = document.getElementById('skill-nodes');
  const svg = document.getElementById('constellation-svg');
  const width = container.offsetWidth;
  const height = container.offsetHeight;

  let nodes = [];

  // Create category nodes first
  const categoryKeys = Object.keys(competencies);
  const radius = Math.min(width, height) / 2 - 100;
  categoryKeys.forEach((cat, idx) => {
    const angle = (idx / categoryKeys.length) * Math.PI * 2;
    const x = width / 2 + radius * Math.cos(angle);
    const y = height / 2 + radius * Math.sin(angle);
    const node = createNode(cat, x, y, true);
    nodes.push(node);

    // child skill nodes
    const skills = competencies[cat];
    const childRadius = 100;
    skills.forEach((skill, sIdx) => {
      const childAngle = (sIdx / skills.length) * Math.PI * 2;
      const sx = x + childRadius * Math.cos(childAngle);
      const sy = y + childRadius * Math.sin(childAngle);
      const skillNode = createNode(skill, sx, sy, false);
      nodes.push(skillNode);

      // Draw line from skill to category
      drawLine(svg, x, y, sx, sy);
    });

    // Line from category to center
    drawLine(svg, width / 2, height / 2, x, y);
  });
}

function createNode(label, x, y, isCategory) {
  const node = document.createElement('div');
  node.className = 'skill-node' + (isCategory ? ' category' : '');
  node.style.left = x + 'px';
  node.style.top = y + 'px';

  const inner = document.createElement('div');
  inner.className = 'skill-node-inner';
  inner.textContent = label;
  node.appendChild(inner);

  document.getElementById('skill-nodes').appendChild(node);
  return { x, y };
}

function drawLine(svg, x1, y1, x2, y2) {
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line.setAttribute('x1', x1);
  line.setAttribute('y1', y1);
  line.setAttribute('x2', x2);
  line.setAttribute('y2', y2);
  svg.appendChild(line);
}

/* ---------- Progress Ring Percentage ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const rings = document.querySelectorAll('.progress-ring-fill');
  rings.forEach((ring) => {
    const percentage = ring.getAttribute('data-percentage');
    const circumference = 2 * Math.PI * 50;
    const offset = circumference - (percentage / 100) * circumference;
    ring.style.strokeDashoffset = offset;
  });
});