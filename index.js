#!/usr/bin/env node

/**
 * skill-manager - Browse, search, and manage OpenClaw skills
 * 
 * Navigate 50+ skills easily: list, search, read docs, find locations.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const SKILLS_DIR = path.join(process.env.HOME, '.openclaw/workspace/skills');

// Parse SKILL.md to extract name and description
function parseSkillMd(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split('\n');
    
    let name = path.basename(path.dirname(filePath));
    let description = '';
    
    // Find first # heading for name
    for (const line of lines) {
      if (line.startsWith('# ') && !name) {
        name = line.replace(/^# /, '').trim();
        break;
      }
    }
    
    // Find description (first non-empty paragraph after heading)
    let foundHeading = false;
    for (const line of lines) {
      if (line.startsWith('# ')) {
        foundHeading = true;
        continue;
      }
      if (foundHeading && line.trim() && !line.startsWith('#')) {
        description = line.trim();
        break;
      }
    }
    
    return { name, description };
  } catch (err) {
    return { name: path.basename(path.dirname(filePath)), description: '' };
  }
}

// Get all skills
function getSkills() {
  if (!fs.existsSync(SKILLS_DIR)) {
    console.error(`Skills directory not found: ${SKILLS_DIR}`);
    process.exit(1);
  }
  
  const skills = [];
  const dirs = fs.readdirSync(SKILLS_DIR);
  
  for (const dir of dirs) {
    const skillPath = path.join(SKILLS_DIR, dir);
    const skillMdPath = path.join(skillPath, 'SKILL.md');
    
    if (fs.existsSync(skillMdPath)) {
      const { name, description } = parseSkillMd(skillMdPath);
      skills.push({
        id: dir,
        name,
        description,
        path: skillPath,
        mdPath: skillMdPath
      });
    }
  }
  
  return skills.sort((a, b) => a.id.localeCompare(b.id));
}

// List all skills
function listSkills(options = {}) {
  const skills = getSkills();
  
  console.log(`\n📚 Installed Skills (${skills.length}):\n`);
  
  skills.forEach((skill, i) => {
    if (options.compact) {
      console.log(`${i + 1}. ${skill.id}`);
    } else {
      console.log(`${i + 1}. ${skill.name}`);
      if (skill.description) {
        console.log(`   ${skill.description}`);
      }
      if (options.showPaths) {
        console.log(`   Path: ${skill.path}`);
      }
      console.log('');
    }
  });
}

// Search skills
function searchSkills(query, options = {}) {
  const skills = getSkills();
  const lowerQuery = query.toLowerCase();
  
  const matches = skills.filter(skill => {
    const searchText = `${skill.id} ${skill.name} ${skill.description}`.toLowerCase();
    return searchText.includes(lowerQuery);
  });
  
  if (matches.length === 0) {
    console.log(`\n❌ No skills found matching: "${query}"\n`);
    return;
  }
  
  console.log(`\n🔍 Found ${matches.length} skill(s) matching "${query}":\n`);
  
  matches.forEach((skill, i) => {
    console.log(`${i + 1}. ${skill.name} (${skill.id})`);
    if (skill.description) {
      console.log(`   ${skill.description}`);
    }
    if (options.showPaths) {
      console.log(`   Path: ${skill.path}`);
    }
    console.log('');
  });
}

// Show skill details
function showSkill(skillId, options = {}) {
  const skills = getSkills();
  const skill = skills.find(s => s.id === skillId || s.name.toLowerCase() === skillId.toLowerCase());
  
  if (!skill) {
    console.error(`\n❌ Skill not found: ${skillId}\n`);
    console.log(`Try: skill-manager list\n`);
    process.exit(1);
  }
  
  console.log(`\n📖 ${skill.name}\n`);
  console.log(`ID: ${skill.id}`);
  console.log(`Path: ${skill.path}`);
  console.log('');
  
  if (options.full) {
    // Show full SKILL.md content
    const content = fs.readFileSync(skill.mdPath, 'utf8');
    console.log(content);
  } else {
    // Show description only
    if (skill.description) {
      console.log(skill.description);
      console.log('');
    }
    console.log(`For full docs: skill-manager show ${skill.id} --full`);
    console.log(`Or read: ${skill.mdPath}\n`);
  }
}

// CLI
const args = process.argv.slice(2);

if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log(`
skill-manager - Browse, search, and manage OpenClaw skills

Usage:
  skill-manager [command] [options]

Commands:
  list                     List all installed skills
  search <query>           Search skills by keyword
  show <skill-id>          Show skill details
  count                    Show skill count
  paths                    List skill paths

Options:
  --compact                Compact list (IDs only)
  --full                   Show full SKILL.md content
  --paths                  Show file paths
  --help, -h               Show this help

Examples:
  skill-manager list
  skill-manager search notion
  skill-manager show notion-tasks
  skill-manager show github --full
  skill-manager list --paths

Skills directory: ${SKILLS_DIR}
`);
  process.exit(0);
}

const command = args[0];
const options = {
  compact: args.includes('--compact'),
  full: args.includes('--full'),
  showPaths: args.includes('--paths')
};

try {
  switch (command) {
    case 'list':
      listSkills(options);
      break;
      
    case 'search':
      if (!args[1]) {
        console.error('Error: search query required');
        process.exit(1);
      }
      searchSkills(args[1], options);
      break;
      
    case 'show':
      if (!args[1]) {
        console.error('Error: skill ID required');
        process.exit(1);
      }
      showSkill(args[1], options);
      break;
      
    case 'count':
      const skills = getSkills();
      console.log(`\n📊 Total skills: ${skills.length}\n`);
      break;
      
    case 'paths':
      listSkills({ ...options, showPaths: true });
      break;
      
    default:
      console.error(`Unknown command: ${command}`);
      console.error('Run with --help for usage');
      process.exit(1);
  }
} catch (error) {
  console.error(`\nError: ${error.message}\n`);
  process.exit(1);
}
