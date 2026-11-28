# 🤝 Contributing to IdeaForge AI

Thank you for your interest in contributing to **IdeaForge AI**! We welcome contributions from the community and are grateful for any help you can provide.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How to Contribute](#how-to-contribute)
- [Development Guidelines](#development-guidelines)
- [Adding New Startup Ideas](#adding-new-startup-ideas)
- [Adding Real AI Integration](#adding-real-ai-integration)
- [Pull Request Process](#pull-request-process)
- [Style Guide](#style-guide)

---

## 📜 Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment. Please:

- 🤝 Be respectful and constructive in discussions
- 🌍 Welcome diverse perspectives and experiences
- 💬 Use inclusive language
- 🎯 Focus on what is best for the community
- ❤️ Show empathy towards other community members

---

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code recommended)
- Basic knowledge of HTML, CSS, and JavaScript
- Git installed on your machine

### Setup

```bash
# 1. Fork the repository on GitHub

# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/ideaforge-ai.git

# 3. Navigate to the project
cd ideaforge-ai

# 4. Open in your editor
code .

# 5. Open index.html in browser to test
open index.html
```

No build tools, npm install, or configuration needed!

---

## 🛠️ How to Contribute

### 🐛 Reporting Bugs

1. Check if the bug has already been reported in [Issues](../../issues)
2. If not, create a new issue with:
   - **Title**: Clear, descriptive summary
   - **Description**: Steps to reproduce the bug
   - **Expected behavior**: What should happen
   - **Actual behavior**: What actually happens
   - **Browser/OS**: Your environment details
   - **Screenshots**: If applicable

### 💡 Suggesting Features

1. Check [Issues](../../issues) for existing feature requests
2. Create a new issue with the `feature` label
3. Describe the feature, its benefits, and potential implementation

### 📝 Submitting Code

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Test in multiple browsers
5. Commit: `git commit -m "Add: your feature description"`
6. Push: `git push origin feature/your-feature`
7. Open a Pull Request

---

## 📐 Development Guidelines

### File Structure Rules

| File | Responsibility |
|------|---------------|
| `index.html` | HTML structure ONLY — no inline styles or scripts |
| `style.css` | ALL styling — use CSS variables for consistency |
| `logic.js` | ALL JavaScript logic — keep functions small and documented |

### CSS Guidelines

```css
/* ✅ DO: Use CSS variables */
color: var(--text-primary);
border-radius: var(--radius-md);
transition: all var(--transition-base);

/* ❌ DON'T: Use hardcoded values */
color: #f1f5f9;
border-radius: 12px;
transition: all 250ms ease;
```

### JavaScript Guidelines

```javascript
// ✅ DO: Use const/let, arrow functions, template literals
const generateIdea = async () => {
    const idea = selectIdea(industry);
    populateIdeaCard(idea);
};

// ❌ DON'T: Use var, string concatenation
var generateIdea = function() {
    var idea = selectIdea(industry);
};
```

---

## 🤖 Adding New Startup Ideas

To add a new startup idea, add an entry to the `ideasDatabase` object in `logic.js`:

```javascript
// In logic.js, inside ideasDatabase object:
your_industry: [
    {
        title: "Your Startup Name",
        description: "Detailed description of the startup (2-3 sentences)...",
        industry: "Industry Name",
        market: "B2B",  // B2B, B2C, B2B2C, Enterprise, or SMB
        scores: {
            innovation: 85,      // 0-100
            feasibility: 72,     // 0-100
            marketSize: 91,      // 0-100
            profitability: 78    // 0-100
        },
        targetAudience: [
            "Audience segment 1",
            "Audience segment 2",
            "Audience segment 3",
            "Audience segment 4"
        ],
        revenueStreams: [
            "Revenue model 1",
            "Revenue model 2",
            "Revenue model 3",
            "Revenue model 4"
        ],
        marketOpportunities: [
            "Market stat/opportunity 1",
            "Market stat/opportunity 2",
            "Market stat/opportunity 3",
            "Market stat/opportunity 4"
        ],
        keyRisks: [
            "Risk factor 1",
            "Risk factor 2",
            "Risk factor 3",
            "Risk factor 4"
        ],
        mission: "Your mission statement...",
        phases: {
            phase1: ["Task 1", "Task 2", "Task 3", "Task 4"],
            phase2: ["Task 1", "Task 2", "Task 3", "Task 4"],
            phase3: ["Task 1", "Task 2", "Task 3", "Task 4"]
        },
        financials: {
            year1Revenue: "$XXK",
            year2Revenue: "$X.XM",
            year3Revenue: "$XXM",
            breakeven: "Month XX"
        },
        competitors: [
            { name: "Competitor 1", strength: "Their advantage", weakness: "Their weakness" },
            { name: "Competitor 2", strength: "Their advantage", weakness: "Their weakness" },
            { name: "Competitor 3", strength: "Their advantage", weakness: "Their weakness" },
            { name: "Competitor 4", strength: "Their advantage", weakness: "Their weakness" }
        ],
        techStack: [
            { category: "Category 1", tools: "Tool1, Tool2, Tool3" },
            { category: "Category 2", tools: "Tool1, Tool2, Tool3" },
            { category: "Category 3", tools: "Tool1, Tool2, Tool3" },
            { category: "Category 4", tools: "Tool1, Tool2, Tool3" }
        ]
    }
]
```

Also add the industry to the `<select>` dropdown in `index.html` if it's a new industry.

---

## 🧠 Adding Real AI Integration

Want to connect a real AI API? Here's how:

### OpenAI GPT-4 Example

```javascript
// Replace the selectIdea() function in logic.js:

async function selectIdea(industry, targetMarket) {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer YOUR_API_KEY`
        },
        body: JSON.stringify({
            model: 'gpt-4',
            messages: [{
                role: 'system',
                content: 'Generate a startup idea in JSON format with these fields: title, description, industry, market, scores, targetAudience, revenueStreams, marketOpportunities, keyRisks, mission, phases, financials, competitors, techStack'
            }, {
                role: 'user',
                content: `Generate a ${industry} startup idea for ${targetMarket} market`
            }],
            response_format: { type: 'json_object' }
        })
    });
    
    const data = await response.json();
    return JSON.parse(data.choices[0].message.content);
}
```

> ⚠️ **Never commit API keys!** Use environment variables or a backend proxy.

---

## ✅ Pull Request Process

1. **Test** your changes in Chrome, Firefox, and Safari
2. **Ensure** no console errors
3. **Update** CHANGELOG.md if adding features
4. **Describe** your changes clearly in the PR
5. **Link** related issues (if any)
6. **Wait** for review — we aim to review within 48 hours

### PR Title Convention

```
Add: new feature description
Fix: bug description
Update: what was changed
Style: UI/CSS changes
Docs: documentation changes
Refactor: code improvements
```

---

## 🎨 Style Guide

### Colors (Use CSS variables)
- Primary: `var(--purple)` / `#8b5cf6`
- Secondary: `var(--cyan)` / `#06b6d4`
- Accent: `var(--fuchsia)` / `#d946ef`
- Success: `var(--emerald)` / `#10b981`
- Warning: `var(--amber)` / `#f59e0b`

### Typography
- Headings: `Space Grotesk` (700 weight)
- Body: `Inter` (400-600 weight)

### Spacing
- Use multiples of 4px (4, 8, 12, 16, 20, 24, 28, 32)

### Border Radius
- Small: `var(--radius-sm)` / 8px
- Medium: `var(--radius-md)` / 12px
- Large: `var(--radius-lg)` / 16px
- Extra Large: `var(--radius-xl)` / 20px

---

## 💬 Questions?

If you have questions about contributing, feel free to:
- Open a [Discussion](../../discussions)
- Create an [Issue](../../issues) with the `question` label

**Thank you for helping make IdeaForge AI better! 🚀**
