# skill-manager

Browse, search, and manage OpenClaw skills. Navigate 50+ skills easily.

## What It Does

- 📚 List all installed skills
- 🔍 Search skills by keyword
- 📖 Show skill documentation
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

## Examples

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

## Why This Tool

With 50+ skills in OpenClaw, it's hard to:
- Remember what's installed
- Find the right skill for a task
- Quickly check skill documentation

skill-manager solves this by providing instant access to:
- Skill catalog
- Search functionality
- Documentation lookup
- Path discovery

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
