const pdfParse = require('pdf-parse');
const fs = require('fs');
const path = require('path');

class ResumeAnalyzer {
  constructor() {
    this.uploadDir = path.join(__dirname, '../uploads/resumes');
    this.ensureUploadDir();
  }

  ensureUploadDir() {
    try {
      if (!fs.existsSync(this.uploadDir)) {
        fs.mkdirSync(this.uploadDir, { recursive: true });
        console.log(`Created upload directory: ${this.uploadDir}`);
      }
    } catch (error) {
      console.error('Error creating upload directory:', error);
      throw new Error(`Failed to create upload directory: ${error.message}`);
    }
  }

  async extractTextFromPDF(filePath) {
    try {
      const dataBuffer = fs.readFileSync(filePath);
      const data = await pdfParse(dataBuffer);
      return data.text;
    } catch (error) {
      console.error('Error extracting text from PDF:', error);
      throw new Error(`Failed to extract text from PDF: ${error.message}`);
    }
  }

  async extractTextFromTXT(filePath) {
    try {
      const text = fs.readFileSync(filePath, 'utf8');
      return text;
    } catch (error) {
      console.error('Error reading text file:', error);
      throw new Error(`Failed to read text file: ${error.message}`);
    }
  }

  async extractTextFromFile(filePath, originalName) {
    const extension = path.extname(originalName).toLowerCase();
    
    switch (extension) {
      case '.pdf':
        return await this.extractTextFromPDF(filePath);
      case '.txt':
        return await this.extractTextFromTXT(filePath);
      default:
        throw new Error(`Unsupported file type: ${extension}`);
    }
  }

  parseResumeData(text) {
    // Enhanced resume parsing with dynamic sections
    const lines = text.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    
    // Extract basic information using regex patterns
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
    const phoneRegex = /(\+?1[-.\s]?)?\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})/g;
    const linkedinRegex = /(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[a-zA-Z0-9-]+\/?/gi;
    const githubRegex = /(?:https?:\/\/)?(?:www\.)?github\.com\/[a-zA-Z0-9-]+\/?/gi;
    const leetcodeRegex = /(?:https?:\/\/)?(?:www\.)?leetcode\.com\/[a-zA-Z0-9-]+\/?/gi;
    const codeforcesRegex = /(?:https?:\/\/)?(?:www\.)?codeforces\.com\/profile\/[a-zA-Z0-9-]+\/?/gi;
    const codechefRegex = /(?:https?:\/\/)?(?:www\.)?codechef\.com\/users\/[a-zA-Z0-9-]+\/?/gi;
    
    // Dynamic sections - will detect any section that looks like a header
    const sections = {
      contact: [],
      education: [],
      experience: [],
      skills: [],
      projects: [],
      certifications: [],
      leadership: [],
      communities: [],
      achievements: [],
      publications: [],
      languages: [],
      interests: [],
      other: []
    };

    let currentSection = null;
    let sectionOrder = [];
    
    // Enhanced section detection
    const sectionKeywords = {
      'education': ['education', 'academic', 'qualification', 'degree', 'university', 'college', 'school'],
      'experience': ['experience', 'work history', 'employment', 'career', 'professional', 'internship', 'job'],
      'skills': ['skills', 'technical skills', 'competencies', 'technologies', 'tools', 'programming'],
      'projects': ['projects', 'portfolio', 'work', 'development', 'built', 'created'],
      'certifications': ['certification', 'certificates', 'certified', 'license', 'credentials'],
      'leadership': ['leadership', 'lead', 'managed', 'team', 'supervised', 'directed'],
      'communities': ['communities', 'community', 'volunteer', 'volunteering', 'social work'],
      'achievements': ['achievements', 'awards', 'honors', 'recognition', 'accomplishments'],
      'publications': ['publications', 'papers', 'research', 'published', 'journal'],
      'languages': ['languages', 'language', 'spoken', 'fluent', 'proficient'],
      'interests': ['interests', 'hobbies', 'passion', 'personal']
    };

    // Process each line
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const lowerLine = line.toLowerCase();
      
      // Check for section headers
      let detectedSection = null;
      for (const [sectionName, keywords] of Object.entries(sectionKeywords)) {
        for (const keyword of keywords) {
          if (lowerLine.includes(keyword) && line.length < 50) { // Short lines are likely headers
            detectedSection = sectionName;
            break;
          }
        }
        if (detectedSection) break;
      }

      // Also check for common header patterns
      if (!detectedSection) {
        if (line.match(/^[A-Z][A-Z\s]+$/)) { // ALL CAPS headers
          const cleanHeader = lowerLine.replace(/[^a-z\s]/g, '').trim();
          for (const [sectionName, keywords] of Object.entries(sectionKeywords)) {
            for (const keyword of keywords) {
              if (cleanHeader.includes(keyword)) {
                detectedSection = sectionName;
                break;
              }
            }
            if (detectedSection) break;
          }
        }
      }

      if (detectedSection) {
        currentSection = detectedSection;
        if (!sectionOrder.includes(detectedSection)) {
          sectionOrder.push(detectedSection);
        }
        continue;
      }

      // Extract contact information from any line
      const email = line.match(emailRegex);
      if (email) {
        sections.contact.push(...email);
      }

      const phone = line.match(phoneRegex);
      if (phone) {
        sections.contact.push(...phone);
      }

      const linkedin = line.match(linkedinRegex);
      if (linkedin) {
        sections.contact.push(...linkedin);
      }

      const github = line.match(githubRegex);
      if (github) {
        sections.contact.push(...github);
      }

      const leetcode = line.match(leetcodeRegex);
      if (leetcode) {
        sections.contact.push(...leetcode);
      }

      const codeforces = line.match(codeforcesRegex);
      if (codeforces) {
        sections.contact.push(...codeforces);
      }

      const codechef = line.match(codechefRegex);
      if (codechef) {
        sections.contact.push(...codechef);
      }

      // Add content to current section
      if (currentSection && sections[currentSection]) {
        sections[currentSection].push(line);
      } else if (line.length > 10) { // Add substantial content to 'other' if no section
        sections.other.push(line);
      }
    }

    // Extract name (usually first line or before email)
    let name = 'Unknown';
    for (let i = 0; i < Math.min(5, lines.length); i++) {
      const line = lines[i];
      if (line.length > 2 && line.length < 50 && !line.includes('@') && !line.match(phoneRegex)) {
        name = line;
        break;
      }
    }

    // Enhanced skills extraction
    const skillKeywords = [
      // Programming Languages
      'javascript', 'python', 'java', 'c++', 'c#', 'php', 'ruby', 'go', 'rust', 'swift', 'kotlin',
      'typescript', 'dart', 'scala', 'r', 'matlab', 'perl', 'haskell', 'clojure',
      
      // Web Technologies
      'react', 'vue', 'angular', 'node', 'express', 'django', 'flask', 'spring', 'laravel',
      'html', 'css', 'sass', 'scss', 'bootstrap', 'tailwind', 'jquery', 'next.js', 'nuxt.js',
      
      // Databases
      'mongodb', 'postgresql', 'mysql', 'sqlite', 'redis', 'elasticsearch', 'cassandra',
      'oracle', 'sql server', 'dynamodb', 'firebase', 'supabase',
      
      // Cloud & DevOps
      'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'jenkins', 'gitlab', 'github actions',
      'terraform', 'ansible', 'nginx', 'apache', 'linux', 'ubuntu', 'centos',
      
      // Mobile & Desktop
      'react native', 'flutter', 'xamarin', 'ionic', 'cordova', 'electron', 'qt',
      
      // Data Science & AI
      'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'keras', 'scikit-learn',
      'pandas', 'numpy', 'matplotlib', 'seaborn', 'jupyter', 'data science', 'ai', 'nlp',
      
      // Other Technologies
      'git', 'svn', 'mercurial', 'webpack', 'babel', 'eslint', 'prettier', 'jest', 'mocha',
      'cypress', 'selenium', 'graphql', 'rest api', 'microservices', 'agile', 'scrum',
      'tdd', 'bdd', 'ci/cd', 'api', 'json', 'xml', 'yaml', 'markdown'
    ];

    const foundSkills = [];
    const allText = text.toLowerCase();
    
    skillKeywords.forEach(skill => {
      if (allText.includes(skill)) {
        foundSkills.push(skill);
      }
    });

    // Clean up sections - remove empty ones and duplicates
    const cleanedSections = {};
    for (const [key, value] of Object.entries(sections)) {
      if (value && value.length > 0) {
        cleanedSections[key] = [...new Set(value)]; // Remove duplicates
      }
    }

    return {
      name: name,
      contact: [...new Set(sections.contact)], // Remove duplicates
      education: sections.education || [],
      experience: sections.experience || [],
      skills: foundSkills,
      projects: sections.projects || [],
      certifications: sections.certifications || [],
      leadership: sections.leadership || [],
      communities: sections.communities || [],
      achievements: sections.achievements || [],
      publications: sections.publications || [],
      languages: sections.languages || [],
      interests: sections.interests || [],
      other: sections.other || [],
      sectionOrder: sectionOrder, // Track the order sections appeared
      rawText: text // Full text for better analysis
    };
  }

  async analyzeResume(filePath, originalName) {
    try {
      console.log(`Starting resume analysis for: ${originalName}`);
      
      // Extract text from file
      const text = await this.extractTextFromFile(filePath, originalName);
      console.log('Resume text extracted successfully');
      
      // Parse resume data
      const resumeData = this.parseResumeData(text);
      console.log('Resume data parsed successfully');
      
      return {
        fileName: originalName,
        resumeData: resumeData,
        extractedAt: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error analyzing resume:', error);
      throw error;
    }
  }

  // Clean up uploaded files
  cleanupFile(filePath) {
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        console.log(`Cleaned up file: ${filePath}`);
      }
    } catch (error) {
      console.error('Error cleaning up file:', error);
    }
  }
}

module.exports = ResumeAnalyzer;
