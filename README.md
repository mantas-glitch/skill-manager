# skill-manager

Browse, search, and manage OpenClaw skills. Navigate 50+ skills easily.

## What It Does

- 📚 List all installed skills
- 🔍 Search skills locally or on ClawHub
- 📖 Show skill documentation
- 📥 Install skills from ClawHub
- 🤖 Auto-discover and install missing skills
- 📊 Count installed skills
- 🗺️  Find skill file paths

## Install

```bash
npm install -g skill-manager
```

Or run directly:

```bash
cd ~/projects/openclaw/tools/skill-manager
node index.js [command]
```

## Commands

### List All Skills

```bash
# Full list with descriptions
skill-manager list

# Compact (IDs only)
skill-manager list --compact

# With file paths
skill-manager list --paths
```

### Search Skills

```bash
# Search by keyword
skill-manager search notion
skill-manager search github
skill-manager search video

# Shows matching skills with descriptions
```

### Show Skill Details

```bash
# Show summary
skill-manager show notion-tasks

# Show full SKILL.md content
skill-manager show github --full

# Quick reference without leaving terminal
```

### Count Skills

```bash
skill-manager count
# Output: 📊 Total skills: 34
```

### List Paths

```bash
skill-manager paths
# Shows all skills with file system locations
```

### Search Online (ClawHub)

```bash
# Search local first, then ClawHub if not found
skill-manager search "email parser" --online

# Search only ClawHub
skill-manager discover "video generation"
```

### Install from ClawHub

```bash
# Install specific skill
skill-manager install kie-ai

# Auto-discover and install
skill-manager discover "email automation" --auto-install
```

### Auto-Discovery Workflow

```bash
# Agent needs email parsing
skill-manager discover "email parser"

# Output:
# 1. Searches locally first
# 2. If not found, searches ClawHub
# 3. Shows best matches
# 4. Optionally auto-installs with --auto-install

# Full autonomous mode
skill-manager discover "stripe integration" --auto-install
# Finds best match on ClawHub, installs it, shows docs
```

## Examples

### Basic Usage

```bash
# Browse all skills
skill-manager list

# Find skills related to "email"
skill-manager search email

# Quick lookup
skill-manager show github

# Read full docs in terminal
skill-manager show pr-reviewer --full

# How many skills installed?
skill-manager count
```

### Autonomous Agent Scenarios

**Scenario 1:** Agent needs video generation
```bash
skill-manager discover "video generation"
# → Found locally: kie-ai, ugc-pipeline
# → Use immediately
```

**Scenario 2:** Agent needs Airtable integration (not installed)
```bash
skill-manager discover "airtable" --auto-install
# → Not found locally
# → Search ClawHub → Found: airtable-api
# → Auto-install
# → Ready to use
```

**Scenario 3:** Agent uncertain about skill name
```bash
skill-manager search "calendar" --online
# → Search local + ClawHub
# → Shows all matches
# → Agent picks best one
```

**Scenario 4:** Full autonomous mode
```bash
# Agent gets task: "Send invoice via Stripe"
skill-manager discover "stripe" --auto-install
# → Auto-discovers, installs, ready to use
# → Zero human intervention
```

## Output Examples

### List Command

```
📚 Installed Skills (34):

1. notion-tasks
   Manage tasks in Notion Tasks database.

2. github
   Interact with GitHub using gh CLI.

3. pr-agent
   Automated GitHub PR reviewer with Telegram integration.
```

### Search Command

```
🔍 Found 2 skill(s) matching "notion":

1. notion-tasks (notion-tasks)
   Manage tasks in Notion Tasks database.

2. notion (notion)
   Notion API for creating and managing pages.
```

### Show Command

```
📖 notion-tasks

ID: notion-tasks
Path: ~/.openclaw/workspace/skills/notion-tasks

Manage tasks in Notion Tasks database. Add, read, update tasks.

For full docs: skill-manager show notion-tasks --full
Or read: ~/.openclaw/workspace/skills/notion-tasks/SKILL.md
```

## Use Cases

### Discover Skills

```bash
# What skills do I have?
skill-manager list

# What can I do with GitHub?
skill-manager search github
```

### Quick Reference

```bash
# How do I use the github skill again?
skill-manager show github --full

# No need to open files manually
```

### Find Related Skills

```bash
# All email-related skills
skill-manager search email

# All video tools
skill-manager search video
```

### Audit Installed Skills

```bash
# Count total
skill-manager count

# List all with paths
skill-manager paths

# Check what's installed
skill-manager list --compact
```

## Autonomous Agent Workflow

**Problem:** Agent needs a skill but doesn't know if it's installed.

**Solution:** Auto-discovery pipeline

```bash
# Agent needs to send emails
skill-manager discover "email"

# 1. Search locally → Found: email skill
# 2. Use it immediately

# Agent needs Stripe integration
skill-manager discover "stripe payment" --auto-install

# 1. Search locally → Not found
# 2. Search ClawHub → Found: stripe-api skill
# 3. Auto-install
# 4. Use it immediately
```

**Key benefit:** Agents can autonomously discover and install skills without human intervention.

## Why This Tool

With 50+ skills in OpenClaw, it's hard to:
- Remember what's installed
- Find the right skill for a task
- Quickly check skill documentation
- Know what skills exist in ClawHub

skill-manager solves this by providing instant access to:
- Local skill catalog
- ClawHub search
- Auto-installation
- Documentation lookup
- Autonomous discovery

## Integration with OpenClaw

Use via exec tool:

```javascript
// List skills
exec('skill-manager list --compact')

// Search
exec('skill-manager search api')

// Show docs
exec('skill-manager show github')
```

## Skills Directory

Default location: `~/.openclaw/workspace/skills/`

Each skill has a `SKILL.md` file that skill-manager parses.

## Requirements

- Node.js 14+
- OpenClaw with skills installed

## License

MIT
