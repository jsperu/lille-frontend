const fs = require('fs');
const path = require('path');
const MarkdownIt = require('markdown-it');

// Initialize markdown parser
const md = new MarkdownIt();

// File paths
const inputFile = path.join(__dirname, 'public', 'cv_jsperu_06_2025.md');
const outputFile = path.join(__dirname, 'public', 'cv_jsperu_06_2025.json');

// Read markdown file
const markdownContent = fs.readFileSync(inputFile, 'utf8');

// Parse markdown to HTML (for reference if needed)
const htmlContent = md.render(markdownContent);

// Function to extract content between markdown headings
function extractSection(content, sectionHeading, nextSectionHeading = null) {
  const sectionRegex = new RegExp(`## ${sectionHeading}\\s*\\n([\\s\\S]*?)${nextSectionHeading ? `## ${nextSectionHeading}` : '$'}`, 'i');
  const match = content.match(sectionRegex);
  return match ? match[1].trim() : '';
}

// Function to extract subsections within a section
function extractSubsections(sectionContent) {
  const subsectionRegex = /### ([^\n]+)\s*\n([\s\S]*?)(?=### |$)/g;
  const subsections = {};
  let match;

  while ((match = subsectionRegex.exec(sectionContent)) !== null) {
    const title = match[1].trim();
    const content = match[2].trim();
    subsections[title] = content;
  }

  return subsections;
}

// Function to extract personal information
function extractBasics(content) {
  const nameMatch = content.match(/# ([^\n]+)/);
  const name = nameMatch ? nameMatch[1].trim() : '';

  const titleMatch = content.match(/\*\*([^*]+)\*\*/);
  const label = titleMatch ? titleMatch[1].trim() : '';

  const emailMatch = content.match(/✉️ \[([^\]]+)\]\(mailto:([^)]+)\)/);
  const email = emailMatch ? emailMatch[2].trim() : '';

  const phoneMatch = content.match(/📞 ([^\n]+)/);
  const phone = phoneMatch ? phoneMatch[1].trim() : '';

  const locationMatch = content.match(/📍 ([^\n]+)/);
  const location = locationMatch ? locationMatch[1].trim() : '';

  const websiteMatch = content.match(/🌐 \[([^\]]+)\]\(([^)]+)\)/);
  const url = websiteMatch ? websiteMatch[2].trim() : '';
  const websiteName = websiteMatch ? websiteMatch[1].trim() : '';

  const linkedinMatch = content.match(/💼 \[([^\]]+)\]\(([^)]+)\)/);
  const linkedinUrl = linkedinMatch ? linkedinMatch[2].trim() : '';
  const linkedinName = linkedinMatch ? linkedinMatch[1].trim() : '';

  return {
    name,
    label,
    image: '',
    email,
    phone,
    url,
    summary: '',
    location: {
      countryCode: 'FR',
      address: location
    },
    profiles: [
      {
        network: 'LinkedIn',
        username: linkedinName,
        url: linkedinUrl
      }
    ]
  };
}

// Function to extract skills
function extractSkills(content) {
  const skillsSection = extractSection(content, 'Stack Technique', 'Formations');
  const subsections = extractSubsections(skillsSection);

  const skills = [];
  const skillNames = new Set(); // To track unique skill names

  // Process each subsection to extract skills
  Object.entries(subsections).forEach(([category, skillsContent]) => {
    // Extract skills from content (removing markdown formatting)
    const skillList = skillsContent
      .replace(/`([^`]+)`/g, '$1') // Remove backticks
      .split('•')
      .map(skill => skill.trim())
      .filter(skill => skill.length > 0);

    // Add each skill to the skills array
    skillList.forEach(skill => {
      // Remove any markdown separator
      skill = skill.replace(/---/g, '').trim();

      // Skip empty skills or skills that have already been added
      if (!skill || skillNames.has(skill.toLowerCase())) return;

      skillNames.add(skill.toLowerCase());
      skills.push({
        name: skill,
        level: '',
        keywords: [category]
      });
    });
  });

  return skills;
}

// Function to extract education
function extractEducation(content) {
  const educationSection = extractSection(content, 'Formations', 'Certifications');
  const educationEntries = educationSection.split(/### /g).slice(1);

  return educationEntries.map(entry => {
    const lines = entry.trim().split('\n');
    const titleLine = lines[0];

    // Extract year and degree
    const yearDegreeMatch = titleLine.match(/(\d{4}) • (.*)/);
    const year = yearDegreeMatch ? yearDegreeMatch[1] : '';
    const degree = yearDegreeMatch ? yearDegreeMatch[2] : titleLine;

    // Extract institution
    const institutionMatch = lines[1] && lines[1].match(/\*\*([^*]+)\*\*/);
    const institution = institutionMatch ? institutionMatch[1] : '';

    return {
      institution,
      area: degree,
      studyType: '',
      startDate: `${year}-01-01`,
      endDate: `${year}-12-31`,
      score: '',
      courses: []
    };
  });
}

// Function to extract certifications
function extractCertifications(content) {
  const certificationsSection = extractSection(content, 'Certifications', 'Expériences professionnelles');
  const certificationLines = certificationsSection.split('\n').filter(line => line.trim() !== '');

  return certificationLines.map(line => {
    // Remove markdown formatting
    line = line.replace(/\*\*/g, '');

    const yearMatch = line.match(/(\d{4}) - (.*?) - (.*)/);
    if (yearMatch) {
      const year = yearMatch[1];
      const name = yearMatch[2];
      const issuer = yearMatch[3];

      // Use proper date format with startDate and endDate
      return {
        name,
        issuer,
        startDate: `${year}-01-01`,
        endDate: `${parseInt(year) + 5}-01-01`, // Assuming certifications are valid for 5 years
        url: ''
      };
    }
    return null;
  }).filter(cert => cert !== null);
}

// Function to extract work experience
function extractWork(content) {
  const workSection = extractSection(content, 'Expériences professionnelles');
  const workEntries = workSection.split(/### /g).slice(1);

  // Helper function to remove markdown formatting
  function removeMarkdown(text) {
    return text
      .replace(/\*\*([^*]+)\*\*/g, '$1') // Remove bold
      .replace(/\*([^*]+)\*/g, '$1')     // Remove italic
      .replace(/`([^`]+)`/g, '$1');      // Remove code
  }

  return workEntries.map(entry => {
    const lines = entry.trim().split('\n');
    const titleLine = lines[0];

    // Extract company and location
    const companyLocationMatch = titleLine.match(/(.*?) • (.*)/);
    const company = companyLocationMatch ? companyLocationMatch[1] : titleLine;
    const location = companyLocationMatch ? companyLocationMatch[2] : '';

    // Extract position and dates
    const positionDateMatch = lines[1] && lines[1].match(/\*\*(.*?)\*\* \| \*(.*?)\*/);
    const position = positionDateMatch ? positionDateMatch[1] : '';
    const dateRange = positionDateMatch ? positionDateMatch[2] : '';

    // Parse date range
    const dateMatch = dateRange.match(/(\d{2}\/\d{4}) à (\d{2}\/\d{4})/);
    let startDate = '';
    let endDate = '';

    if (dateMatch) {
      const [_, startMonthYear, endMonthYear] = dateMatch;
      const [startMonth, startYear] = startMonthYear.split('/');
      const [endMonth, endYear] = endMonthYear.split('/');

      startDate = `${startYear}-${startMonth}-01`;
      endDate = `${endYear}-${endMonth}-28`; // Using 28 as a safe day value
    }

    // Extract project and methodology
    let project = '';
    let methodology = '';

    for (let i = 2; i < lines.length; i++) {
      if (lines[i].startsWith('> **Projet :**')) {
        project = removeMarkdown(lines[i].replace('> **Projet :**', '').trim());
      } else if (lines[i].startsWith('> **Méthodologie :**')) {
        methodology = removeMarkdown(lines[i].replace('> **Méthodologie :**', '').trim());
      }
    }

    // Extract achievements
    const achievementsStartIndex = lines.findIndex(line => line.includes('**Réalisations :**'));
    const technologiesIndex = lines.findIndex(line => line.startsWith('*Technologies :'));

    let achievements = [];
    if (achievementsStartIndex !== -1) {
      const endIndex = technologiesIndex !== -1 ? technologiesIndex : lines.length;
      achievements = lines
        .slice(achievementsStartIndex + 1, endIndex)
        .filter(line => line.startsWith('- '))
        .map(line => removeMarkdown(line.replace('- ', '').trim()));
    }

    // Extract technologies
    let technologies = '';
    if (technologiesIndex !== -1) {
      technologies = removeMarkdown(lines[technologiesIndex].replace('*Technologies :', '').replace('*', '').trim());
    }

    // Create summary from project, methodology, and technologies
    const summaryParts = [];
    if (project) summaryParts.push(`Projet: ${project}`);
    if (methodology) summaryParts.push(`Méthodologie: ${methodology}`);
    if (achievements.length > 0) summaryParts.push(`Réalisations:\n${achievements.map(a => `- ${a}`).join('\n')}`);
    if (technologies) summaryParts.push(`Technologies: ${technologies}`);

    const summary = summaryParts.join('\n\n');

    return {
      name: company,
      position,
      startDate,
      endDate,
      summary,
      highlights: achievements,
      url: '',
      location
    };
  });
}

// Function to extract languages
function extractLanguages(content) {
  // Since languages aren't explicitly mentioned in the markdown, we'll add default values
  return [
    {
      language: 'français',
      fluency: 'Native Speaker'
    },
    {
      language: 'anglais',
      fluency: 'Professional Working'
    }
  ];
}

// Create the JSON resume object
const jsonResume = {
  "$schema": "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
  basics: extractBasics(markdownContent),
  work: extractWork(markdownContent),
  volunteer: [],
  education: extractEducation(markdownContent),
  awards: [],
  certificates: extractCertifications(markdownContent),
  publications: [],
  skills: extractSkills(markdownContent),
  languages: extractLanguages(markdownContent),
  interests: [],
  references: [],
  projects: [],
  meta: {
    version: "v1.0.0",
    canonical: "https://github.com/jsonresume/resume-schema/blob/v1.0.0/schema.json"
  }
};

// Write the JSON resume to file
fs.writeFileSync(outputFile, JSON.stringify(jsonResume, null, 2));
console.log(`JSON resume created successfully at: ${outputFile}`);
