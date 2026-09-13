/**
 * CareerPilot AI - Phase 4 Resume Intelligence Engine Validation Suite
 */

import { resumeEngine } from '../resumeEngine';

async function runTests() {
  console.log('====================================================');
  console.log('🚀 RUNNING PHASE 4 RESUME INTELLIGENCE ENGINE TESTS');
  console.log('====================================================\n');

  let passedCount = 0;
  let failedCount = 0;

  function assert(condition: boolean, testName: string, detail?: string) {
    if (condition) {
      console.log(`✅ PASS: ${testName}`);
      passedCount++;
    } else {
      console.error(`❌ FAIL: ${testName} - ${detail || 'Assertion failed'}`);
      failedCount++;
    }
  }

  // TEST 1: Valid Resume Text Parsing
  try {
    const validResume = `
      John Doe
      Full Stack Software Engineer
      
      TECHNICAL SKILLS
      Languages: JavaScript, TypeScript, Python, SQL
      Frameworks: React.js, Node.js, Express, Next.js
      Databases: PostgreSQL, MongoDB, Redis
      Cloud: AWS, Docker, Kubernetes
      AI/ML: TensorFlow, PyTorch
      
      WORK EXPERIENCE
      Senior Software Engineer - TechCorp (2022 - Present)
      - Engineered high-availability REST APIs using Node.js handling 100,000+ daily active users.
      - Reduced database query latency by 45% by optimizing PostgreSQL indexes and Redis caching.
      
      PROJECTS
      AI Resume Intelligence Engine
      - Built an automated ATS parsing engine with TypeScript and Docker.
      
      EDUCATION
      B.S. Computer Science - State University (2018 - 2022)
    `;

    const res = await resumeEngine.processResume(null, 'resume.pdf', 'application/pdf', validResume);
    assert(res.extractedSkills.languages.includes('JavaScript'), 'Test 1 - Languages extracted JavaScript');
    assert(res.extractedSkills.frameworks.includes('React'), 'Test 1 - Frameworks extracted React');
    assert(res.extractedSkills.databases.includes('PostgreSQL'), 'Test 1 - Databases extracted PostgreSQL');
    assert(res.extractedSkills.cloud.includes('Docker'), 'Test 1 - Cloud extracted Docker');
    assert(res.resumeQuality.atsScore > 60, 'Test 1 - High ATS Score calculated');
    assert(res.sections.length > 0, 'Test 1 - Detected structured sections');
  } catch (err: any) {
    assert(false, 'Test 1 - Valid Resume Parsing', err.message);
  }

  // TEST 2: Invalid File Handling
  try {
    const dummyCorruptBuffer = Buffer.from('EXE_EXEC_HEADER_DUMMY_BINARY_DATA');
    await resumeEngine.processResume(dummyCorruptBuffer, 'malicious_file.exe', 'application/x-msdownload', '');
    assert(false, 'Test 2 - Invalid file rejection', 'Should have thrown error for .exe file');
  } catch (err: any) {
    assert(err.message.includes('Unsupported file format'), 'Test 2 - Invalid file type properly rejected', err.message);
  }

  // TEST 3: Empty Resume
  try {
    await resumeEngine.processResume(null, 'empty.txt', 'text/plain', '   \n  \t ');
    assert(false, 'Test 3 - Empty resume rejection', 'Should have thrown empty content error');
  } catch (err: any) {
    assert(err.message.includes('Resume content is empty'), 'Test 3 - Empty resume rejected', err.message);
  }

  // TEST 4: Resume with No Technical Skills
  try {
    const nonTechResume = `
      Jane Smith
      Customer Care Specialist
      
      EXPERIENCE
      Customer Service Representative - ServiceCo
      - Managed customer inquiries via phone and email.
      - Maintained high satisfaction ratings across team shifts.
      
      EDUCATION
      High School Diploma - Metro High (2020)
    `;
    const res = await resumeEngine.processResume(null, 'non_tech.txt', 'text/plain', nonTechResume);
    assert(res.extractedSkills.languages.length === 0, 'Test 4 - No programming languages extracted');
    assert(res.extractedSkills.frameworks.length === 0, 'Test 4 - No frameworks extracted');
    assert(res.resumeQuality.improvements.some((imp) => imp.includes('skill')), 'Test 4 - Quality evaluator suggested technical skills');
  } catch (err: any) {
    assert(false, 'Test 4 - No tech skills resume', err.message);
  }

  // TEST 5: Resume with Multiple Aliases Matching
  try {
    const aliasResume = `
      Skills: JS, TS, Py, TF, Postgres, Mongo, GCP, k8s, DL
    `;
    const res = await resumeEngine.processResume(null, 'alias_resume.txt', 'text/plain', aliasResume);
    assert(res.extractedSkills.languages.includes('JavaScript'), 'Test 5 - Alias JS -> JavaScript');
    assert(res.extractedSkills.languages.includes('TypeScript'), 'Test 5 - Alias TS -> TypeScript');
    assert(res.extractedSkills.languages.includes('Python'), 'Test 5 - Alias Py -> Python');
    assert(res.extractedSkills.libraries.includes('TensorFlow'), 'Test 5 - Alias TF -> TensorFlow');
    assert(res.extractedSkills.databases.includes('PostgreSQL'), 'Test 5 - Alias Postgres -> PostgreSQL');
    assert(res.extractedSkills.cloud.includes('Google Cloud Platform'), 'Test 5 - Alias GCP -> Google Cloud Platform');
    assert(res.extractedSkills.cloud.includes('Kubernetes'), 'Test 5 - Alias k8s -> Kubernetes');
  } catch (err: any) {
    assert(false, 'Test 5 - Alias Extraction', err.message);
  }

  // TEST 6: Java vs JavaScript Extraction
  try {
    const jsOnlyResume = `
      Full Stack Web Developer
      Expert in JavaScript, React.js, Node.js, and CSS.
      Developed interactive front-end applications with JavaScript.
    `;
    const resJS = await resumeEngine.processResume(null, 'js_only.txt', 'text/plain', jsOnlyResume);
    assert(resJS.extractedSkills.languages.includes('JavaScript'), 'Test 6a - JavaScript extracted');
    assert(!resJS.extractedSkills.languages.includes('Java'), 'Test 6b - Java NOT extracted from JavaScript');

    const javaAndJSResume = `
      Backend Specialist
      Experience with Java Spring Boot and JavaScript React apps.
    `;
    const resBoth = await resumeEngine.processResume(null, 'java_js.txt', 'text/plain', javaAndJSResume);
    assert(resBoth.extractedSkills.languages.includes('Java'), 'Test 6c - Standalone Java extracted');
    assert(resBoth.extractedSkills.languages.includes('JavaScript'), 'Test 6d - Standalone JavaScript extracted');
  } catch (err: any) {
    assert(false, 'Test 6 - Java vs JavaScript isolation', err.message);
  }

  console.log('\n====================================================');
  console.log(`📊 PHASE 4 SUITE SUMMARY: ${passedCount} PASSED, ${failedCount} FAILED`);
  console.log('====================================================');

  if (failedCount > 0) {
    process.exit(1);
  }
}

runTests();
