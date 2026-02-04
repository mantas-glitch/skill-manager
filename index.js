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

// Search skills locally
function searchSkills(query, options = {}) {
  const skills = getSkills();
  const lowerQuery = query.toLowerCase();
  
  const matches = skills.filter(skill => {
    const searchText = `${skill.id} ${skill.name} ${skill.description}`.toLowerCase();
    return searchText.includes(lowerQuery);
  });
  
  if (matches.length === 0) {
    console.log(`\n❌ No local skills found matching: "${query}"\n`);
    
    if (options.online) {
      console.log(`🌐 Searching ClawHub...\n`);
      searchOnline(query, options);
    } else {
      console.log(`Try: skill-manager search "${query}" --online\n`);
    }
    return;
  }
  
  console.log(`\n🔍 Found ${matches.length} local skill(s) matching "${query}":\n`);
  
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

// Search ClawHub online
function searchOnline(query, options = {}) {
  try {
    const result = execSync(`clawhub search "${query}" --limit 10`, {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe']
    });
    
    // Parse clawhub text output format:
    // skill-name v1.0.0  Description  (score)
    const lines = result.split('\n').filter(l => l.trim() && !l.includes('Searching'));
    
    if (lines.length === 0) {
      console.log(`❌ No skills found on ClawHub matching: "${query}"\n`);
      return [];
    }
    
    const skills = lines.map(line => {
      // Parse: "skill-name v1.0.0  Description  (score)"
      const match = line.match(/^([a-z0-9-]+)\s+v([\d.]+)\s+(.+?)\s+\(([\d.]+)\)/);
      if (match) {
        return {
          id: match[1],
          version: match[2],
          description: match[3].trim(),
          score: parseFloat(match[4])
        };
      }
      return null;
    }).filter(Boolean);
    
    if (skills.length === 0) {
      console.log(`❌ No skills found on ClawHub matching: "${query}"\n`);
      return [];
    }
    
    console.log(`🌐 Found ${skills.length} skill(s) on ClawHub:\n`);
    
    skills.forEach((skill, i) => {
      console.log(`${i + 1}. ${skill.id} v${skill.version}`);
      console.log(`   ${skill.description}`);
      console.log(`   Relevance: ${(skill.score * 100).toFixed(1)}%`);
      if (options.install) {
        console.log(`   Install: skill-manager install ${skill.id}`);
      }
      console.log('');
    });
    
    if (!options.install && skills.length > 0) {
      console.log(`To install: skill-manager install <skill-id>\n`);
    }
    
    return skills;
  } catch (err) {
    console.error(`\n⚠️  ClawHub search failed: ${err.message}`);
    console.error(`Is clawhub CLI installed? npm install -g clawhub\n`);
    return [];
  }
}

// Install skill from ClawHub
function installSkill(skillId, options = {}) {
  console.log(`\n📥 Installing ${skillId} from ClawHub...\n`);
  
  try {
    execSync(`clawhub install ${skillId}`, {
      encoding: 'utf8',
      stdio: 'inherit'
    });
    
    console.log(`\n✅ ${skillId} installed successfully!\n`);
    
    if (options.show) {
      setTimeout(() => {
        showSkill(skillId, options);
      }, 500);
    }
  } catch (err) {
    console.error(`\n❌ Installation failed: ${err.message}\n`);
    process.exit(1);
  }
}

// Auto-discover: search locally, then online, then install
function autoDiscover(query, options = {}) {
  console.log(`\n🔍 Auto-discovering skill for: "${query}"\n`);
  
  // Step 1: Search locally
  const skills = getSkills();
  const lowerQuery = query.toLowerCase();
  
  const localMatches = skills.filter(skill => {
    const searchText = `${skill.id} ${skill.name} ${skill.description}`.toLowerCase();
    return searchText.includes(lowerQuery);
  });
  
  if (localMatches.length > 0) {
    console.log(`✅ Found locally installed skill(s):\n`);
    localMatches.forEach((skill, i) => {
      console.log(`${i + 1}. ${skill.name} (${skill.id})`);
      console.log(`   ${skill.description}\n`);
    });
    
    if (!options.forceOnline) {
      return localMatches;
    }
  }
  
  // Step 2: Search ClawHub
  console.log(`🌐 Searching ClawHub...\n`);
  
  try {
    const result = execSync(`clawhub search "${query}" --limit 5`, {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe']
    });
    
    // Parse clawhub text output
    const lines = result.split('\n').filter(l => l.trim() && !l.includes('Searching'));
    
    if (lines.length === 0) {
      console.log(`❌ No skills found for: "${query}"\n`);
      return [];
    }
    
    const skills = lines.map(line => {
      const match = line.match(/^([a-z0-9-]+)\s+v([\d.]+)\s+(.+?)\s+\(([\d.]+)\)/);
      if (match) {
        return {
          id: match[1],
          version: match[2],
          description: match[3].trim(),
          score: parseFloat(match[4])
        };
      }
      return null;
    }).filter(Boolean);
    
    if (skills.length === 0) {
      console.log(`❌ No skills found for: "${query}"\n`);
      return [];
    }
    
    const topSkill = skills[0];
    
    console.log(`🎯 Best match: ${topSkill.id} v${topSkill.version}`);
    console.log(`   ${topSkill.description}`);
    console.log(`   Relevance: ${(topSkill.score * 100).toFixed(1)}%\n`);
    
    // Step 3: Auto-install if requested
    if (options.autoInstall) {
      console.log(`📥 Auto-installing ${topSkill.id}...\n`);
      installSkill(topSkill.id, { show: true });
      return [topSkill];
    } else {
      console.log(`To install: skill-manager install ${topSkill.id}\n`);
      
      if (skills.length > 1) {
        console.log(`Other matches:`);
        skills.slice(1).forEach((skill, i) => {
          console.log(`  ${i + 2}. ${skill.id} v${skill.version} (${(skill.score * 100).toFixed(1)}%)`);
        });
        console.log('');
      }
      
      return skills;
    }
  } catch (err) {
    console.error(`\n⚠️  ClawHub search failed: ${err.message}`);
    console.error(`Is clawhub CLI installed? npm install -g clawhub\n`);
    return [];
  }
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
  install <skill-id>       Install skill from ClawHub
  discover <query>         Auto-discover and optionally install skill
  count                    Show skill count
  paths                    List skill paths

Options:
  --compact                Compact list (IDs only)
  --full                   Show full SKILL.md content
  --paths                  Show file paths
  --online                 Search ClawHub when no local matches
  --auto-install           Auto-install best match from ClawHub
  --help, -h               Show this help

Examples:
  # Local operations
  skill-manager list
  skill-manager search notion
  skill-manager show github --full

  # Online discovery
  skill-manager search "email parser" --online
  skill-manager install kie-ai
  
  # Auto-discover (search locally, then online)
  skill-manager discover "video generation"
  skill-manager discover "email" --auto-install

Skills directory: ${SKILLS_DIR}
`);
  process.exit(0);
}

const command = args[0];
const options = {
  compact: args.includes('--compact'),
  full: args.includes('--full'),
  showPaths: args.includes('--paths'),
  online: args.includes('--online'),
  autoInstall: args.includes('--auto-install'),
  show: args.includes('--show'),
  forceOnline: args.includes('--force-online'),
  install: true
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
      
    case 'install':
      if (!args[1]) {
        console.error('Error: skill ID required');
        process.exit(1);
      }
      installSkill(args[1], options);
      break;
      
    case 'discover':
      if (!args[1]) {
        console.error('Error: search query required');
        process.exit(1);
      }
      autoDiscover(args[1], options);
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
