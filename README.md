# skill-manager 🛠️

**Autonomous skill discovery and management for OpenClaw agents.**

Navigate 50+ skills, search by keyword, and autonomously acquire new capabilities from [ClawHub](https://clawhub.com) without human intervention.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub](https://img.shields.io/badge/GitHub-mantas--glitch%2Fskill--manager-blue)](https://github.com/mantas-glitch/skill-manager)

---

## 🚀 What It Does

skill-manager is the **missing navigation layer** for OpenClaw's skill ecosystem. With 50+ skills available, agents need a way to:

✅ **Discover** what skills are installed  
✅ **Search** for skills by capability (email, CRM, video, etc.)  
✅ **Read** documentation without leaving the terminal  
✅ **Autonomously acquire** missing skills from ClawHub  

**Key Innovation:** Agents can now discover and install skills on demand, enabling true autonomous capability expansion.

---

## 📦 Installation

### From GitHub (current)

```bash
npm install -g https://github.com/mantas-glitch/skill-manager
```

### From npm (coming soon)

```bash
# After publishing to npm
npm install -g skill-manager
```

### Run without installing

```bash
npx github:mantas-glitch/skill-manager [command]
```

---

## 🎯 Quick Start

```bash
# List all installed skills
skill-manager list

# Search for email-related skills
skill-manager search email

# Show documentation
skill-manager show github

# Auto-discover and install Stripe integration
skill-manager discover "stripe" --auto-install
```

---

## 📚 Commands

### List All Skills

```bash
# Full list with descriptions
skill-manager list

# Compact (IDs only)
skill-manager list --compact

# With file paths
skill-manager list --paths
```

**Output:**
```
📚 Installed Skills (34):

1. notion-tasks
   Manage tasks in Notion Tasks database.

2. pr-agent
   Automated GitHub PR reviewer with Telegram integration.

3. reddit-intel
   Extract business intelligence from subreddits.
```

---

### Search Skills

**Search locally:**
```bash
skill-manager search "email"
```

**Search local + ClawHub:**
```bash
skill-manager search "stripe" --online
```

**Output:**
```
❌ No local skills found matching: "stripe"

🌐 Searching ClawHub...

🌐 Found 2 skill(s) on ClawHub:

1. stripe-cli v1.0.0
   Stripe CLI
   Relevance: 25.4%
   Install: skill-manager install stripe-cli
```

---

### Show Documentation

**Summary:**
```bash
skill-manager show notion-tasks
```

**Full SKILL.md:**
```bash
skill-manager show github --full
```

**Output:**
```
📖 notion-tasks

ID: notion-tasks
Path: ~/.openclaw/workspace/skills/notion-tasks

Manage tasks in Notion Tasks database.

For full docs: skill-manager show notion-tasks --full
Or read: ~/.openclaw/workspace/skills/notion-tasks/SKILL.md
```

---

### Install from ClawHub

```bash
skill-manager install airtable
```

Installs the skill from ClawHub and shows documentation.

---

### Auto-Discovery (The Game Changer)

**The problem:** Agent needs a capability but doesn't know if the skill exists.

**The solution:** Auto-discovery with intelligent fallback.

```bash
# Search locally first, then ClawHub
skill-manager discover "airtable"
```

**Output:**
```
🔍 Auto-discovering skill for: "airtable"

🌐 Searching ClawHub...

🎯 Best match: airtable v1.0.2
   Airtable
   Relevance: 53.5%

To install: skill-manager install airtable
```

**Fully autonomous mode:**
```bash
skill-manager discover "stripe" --auto-install
```

→ Searches locally  
→ If not found, searches ClawHub  
→ Auto-installs best match  
→ Shows documentation  
→ **Ready to use immediately**  

---

## 🤖 Autonomous Agent Workflow

### Scenario 1: Agent Needs Email Parsing

```bash
skill-manager discover "email parser"

# Output:
# ✅ Found locally installed skill: email
# → Uses it immediately
```

### Scenario 2: Agent Needs Stripe (Not Installed)

```bash
skill-manager discover "stripe payment" --auto-install

# Output:
# ❌ Not found locally
# 🌐 Searching ClawHub...
# 🎯 Best match: stripe-cli v1.0.0
# 📥 Auto-installing...
# ✅ Installed successfully!
# → Agent can now process payments
```

### Scenario 3: Agent Uncertain About Capability

```bash
skill-manager search "calendar" --online

# Output:
# Shows all calendar-related skills (local + ClawHub)
# Agent picks best match
```

---

## 💡 Use Cases

### For Agents

**Problem:** "I need to send emails but don't know if an email skill exists."

**Solution:**
```bash
skill-manager discover "email" --auto-install
```

**Result:** Skill found/installed, agent proceeds with task.

---

### For Developers

**Problem:** "What skills do I have installed?"

**Solution:**
```bash
skill-manager list --compact
```

**Result:** Quick reference of all 34+ skills.

---

### For Teams

**Problem:** "How do I use the GitHub skill again?"

**Solution:**
```bash
skill-manager show github --full
```

**Result:** Full documentation in terminal.

---

## 🔥 Real-World Examples

### Example 1: Building a Payment System

```bash
# Agent gets task: "Process Stripe payment"

# Step 1: Check if Stripe skill exists
skill-manager discover "stripe" --auto-install

# Step 2: Skill auto-installs if not found
# Step 3: Agent uses skill to complete payment
# Step 4: Task complete - zero human intervention
```

---

### Example 2: Researching Competitors

```bash
# Agent needs: "Scrape competitor websites"

skill-manager search "web scraping" --online

# Output shows:
# - firecrawl-search (installed)
# - puppeteer-skill (ClawHub)
# - playwright-skill (ClawHub)

# Agent picks best match and installs if needed
```

---

### Example 3: Daily Standup

```bash
# What skills are related to reporting?
skill-manager search "report"

# Output:
# - pr-reviewer (code review reports)
# - ship-log (shipping velocity reports)
# - meeting-prep (standup summaries)
```

---

## 🏗️ How It Works

### Local Search

1. Scans `~/.openclaw/workspace/skills/`
2. Parses `SKILL.md` files
3. Matches query against name + description
4. Returns results instantly

### Online Search (ClawHub)

1. Queries ClawHub skill registry
2. Returns top 10 matches with relevance scores
3. Provides install commands
4. Can auto-install with `--auto-install` flag

### Auto-Discovery Pipeline

```
User query
    ↓
Search locally
    ↓
Found? → Yes → Use immediately
    ↓ No
Search ClawHub
    ↓
Found? → Yes → Show best match
    ↓ (with --auto-install)
Auto-install
    ↓
Show docs
    ↓
Ready to use
```

---

## 🎨 Output Formats

### List Command

**Default:**
```
📚 Installed Skills (34):

1. notion-tasks
   Manage tasks in Notion Tasks database.

2. pr-agent  
   Automated GitHub PR reviewer.
```

**Compact:**
```
1. notion-tasks
2. pr-agent
3. reddit-intel
...
```

**With paths:**
```
1. notion-tasks
   Path: ~/.openclaw/workspace/skills/notion-tasks
```

---

### Search Command

**Local matches:**
```
🔍 Found 3 skill(s) matching "email":

1. email (email)
   Email management and automation.

2. cold-email (cold-email)
   Generate personalized cold email sequences.
```

**Online matches:**
```
🌐 Found 2 skill(s) on ClawHub:

1. stripe-cli v1.0.0
   Stripe CLI
   Relevance: 25.4%
```

---

### Discover Command

```
🔍 Auto-discovering skill for: "airtable"

🌐 Searching ClawHub...

🎯 Best match: airtable v1.0.2
   Airtable
   Relevance: 53.5%

To install: skill-manager install airtable
```

---

## 🚦 Options Reference

| Option | Description |
|--------|-------------|
| `--compact` | Show compact list (IDs only) |
| `--full` | Show full SKILL.md content |
| `--paths` | Show file system paths |
| `--online` | Search ClawHub when no local matches |
| `--auto-install` | Auto-install best match from ClawHub |
| `--help` | Show help |

---

## 🔧 Integration with OpenClaw

### Via exec Tool

```javascript
// In an agent
exec('skill-manager discover "stripe" --auto-install')
exec('skill-manager show github')
exec('skill-manager search crm --online')
```

### Via Skill

Create wrapper skill for common patterns:

```bash
# skill-discovery/SKILL.md

## Usage
When you need a skill:
1. Try: exec('skill-manager discover "<capability>" --auto-install')
2. If found/installed, use it
3. If not found, report to user
```

---

## 📊 Statistics

- **34+ skills** currently installed
- **700+ skills** available on ClawHub
- **Instant** local search (<10ms)
- **~2 seconds** online search
- **~10 seconds** auto-install

---

## 🎯 Why This Matters

### Before skill-manager

**Problem:** Agent needs email parsing capability.

**Agent's thought process:**
1. "Does an email skill exist?"
2. "What's it called?"
3. "How do I install it?"
4. "Where's the documentation?"
5. *(asks human for help)*

**Result:** Task blocked, human intervention required.

---

### After skill-manager

**Problem:** Agent needs email parsing capability.

**Agent's action:**
```bash
skill-manager discover "email parser" --auto-install
```

**Result:** 
- Skill found/installed automatically
- Documentation displayed
- Task proceeds
- **Zero human intervention**

---

## 🏆 Benefits

### For Agents
- ✅ Autonomous skill acquisition
- ✅ No human dependencies
- ✅ Fast capability discovery
- ✅ Self-documenting

### For Developers
- ✅ Quick skill reference
- ✅ Easy documentation lookup
- ✅ Discover new capabilities
- ✅ Track installed skills

### For Teams
- ✅ Shared skill catalog
- ✅ Easy onboarding
- ✅ Consistent tooling
- ✅ Reduced support burden

---

## 🛠️ Requirements

- **Node.js** 14+
- **OpenClaw** with skills installed
- **clawhub CLI** (for online search): `npm install -g clawhub`

---

## 🗂️ Directory Structure

```
~/.openclaw/workspace/skills/
├── notion-tasks/
│   └── SKILL.md
├── pr-agent/
│   └── SKILL.md
├── reddit-intel/
│   └── SKILL.md
└── ...
```

skill-manager parses all `SKILL.md` files to build the catalog.

---

## 🔮 Roadmap

- [ ] **Fuzzy search** - Match typos and similar terms
- [ ] **Skill ratings** - Community ratings from ClawHub
- [ ] **Dependency management** - Auto-install skill dependencies
- [ ] **Update notifications** - Alert when skills have updates
- [ ] **Usage analytics** - Track which skills are used most
- [ ] **Skill recommendations** - Suggest skills based on task
- [ ] **Batch operations** - Install multiple skills at once
- [ ] **Skill verification** - Security scanning before install

---

## 🤝 Contributing

Contributions welcome! Areas of interest:

- Better parsing of SKILL.md formats
- Improved relevance scoring
- Additional search filters (by author, downloads, etc.)
- Integration with other skill registries
- Performance optimizations

---

## 📜 License

MIT

---

## 🙏 Credits

Built with [OpenClaw](https://openclaw.ai) by [@mmatuzas](https://github.com/mmatuzas).

Powered by [ClawHub](https://clawhub.com) for skill discovery.

---

## 🔗 Links

- **OpenClaw:** https://openclaw.ai
- **ClawHub:** https://clawhub.com
- **GitHub:** https://github.com/mantas-glitch/skill-manager

---

## 🎬 Quick Demo

```bash
# Install from GitHub
npm install -g https://github.com/mantas-glitch/skill-manager

# Explore installed skills
skill-manager list

# Find email tools
skill-manager search email

# Need Stripe? Get it automatically
skill-manager discover "stripe" --auto-install

# Read docs
skill-manager show github --full
```

**Result:** Agents can now autonomously acquire new capabilities as they encounter new tasks. True autonomous operation achieved.

---

## 📞 Support

- **Issues:** https://github.com/mantas-glitch/skill-manager/issues
- **Discord:** https://discord.com/invite/clawd
- **Twitter:** [@openclaw](https://twitter.com/openclaw)

---

**Made with ❤️ for the OpenClaw community**
