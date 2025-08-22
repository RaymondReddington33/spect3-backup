const fs = require('fs');
const path = require('path');

// Create multiple test files with different risk levels
function createTestFiles() {
  const publicDir = path.join(__dirname, '..', 'public');
  
  // Ensure public directory exists
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // 1. High Risk - Malicious Demo File
  const maliciousContent = `MALICIOUS DEMO FILE - HIGH RISK INDICATORS

=== SUSPICIOUS PATTERNS ===
- Encrypted content detected
- Suspicious file headers
- Potential malware signatures
- Unusual file structure
- Hidden data streams
- Compressed malicious payload

=== SECURITY FLAGS ===
- File appears to be encrypted
- Contains suspicious patterns
- Multiple warning indicators
- High risk assessment
- Requires immediate attention

=== RISK ASSESSMENT ===
RISK LEVEL: CRITICAL
- Multiple threat indicators
- Encrypted content
- Suspicious patterns
- High probability of malware
- Immediate quarantine recommended

=== WARNINGS ===
1. File contains encrypted sections
2. Suspicious file headers detected
3. Multiple malware signatures found
4. Unusual compression algorithm
5. Hidden data streams present

=== ERRORS ===
1. Cannot fully analyze encrypted content
2. File structure corrupted
3. Multiple integrity violations
4. Security scan incomplete due to encryption

END OF MALICIOUS DEMO FILE`;

  // 2. Medium Risk - Suspicious Archive
  const suspiciousArchiveContent = `SUSPICIOUS ARCHIVE FILE

This file contains:
- Compressed data
- Multiple file types
- Potential hidden content
- Unusual compression ratio

WARNING: This archive may contain:
- Executable files
- Scripts
- Hidden data
- Suspicious content

RISK LEVEL: MEDIUM
- Requires careful analysis
- Check all extracted files
- Monitor system behavior

END OF SUSPICIOUS ARCHIVE`;

  // 3. Low Risk - Normal Document
  const normalDocumentContent = `NORMAL DOCUMENT

This is a standard text document with:
- Regular content
- No suspicious patterns
- Standard formatting
- Normal file structure

CONTENT:
Lorem ipsum dolor sit amet, consectetur adipiscing elit.
Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
Ut enim ad minim veniam, quis nostrud exercitation ullamco.

RISK LEVEL: LOW
- No threats detected
- Safe to open
- Standard document

END OF NORMAL DOCUMENT`;

  // 4. High Risk - Executable-like
  const executableLikeContent = `POTENTIAL EXECUTABLE CONTENT

WARNING: This file may contain executable code!

=== SUSPICIOUS INDICATORS ===
- Binary data detected
- Executable headers
- System calls found
- Registry modifications
- Network connections
- File system access

=== SECURITY ALERTS ===
- High risk of malware
- System modification attempts
- Data exfiltration possible
- Backdoor installation risk

=== RECOMMENDATIONS ===
1. DO NOT EXECUTE
2. Quarantine immediately
3. Run full system scan
4. Check system integrity
5. Monitor network activity

RISK LEVEL: CRITICAL
- Multiple executable indicators
- System modification attempts
- High probability of malware

END OF EXECUTABLE-LIKE FILE`;

  // Create the files
  const files = [
    {
      name: 'malicious-demo.txt',
      content: maliciousContent,
      risk: 'HIGH'
    },
    {
      name: 'suspicious-archive.txt',
      content: suspiciousArchiveContent,
      risk: 'MEDIUM'
    },
    {
      name: 'normal-document.txt',
      content: normalDocumentContent,
      risk: 'LOW'
    },
    {
      name: 'executable-like.txt',
      content: executableLikeContent,
      risk: 'HIGH'
    }
  ];

  files.forEach(file => {
    const filePath = path.join(publicDir, file.name);
    fs.writeFileSync(filePath, file.content);
    console.log(`✅ Created ${file.name} (Risk: ${file.risk})`);
  });

  console.log('\n🎯 Test files created successfully!');
  console.log('📁 Location: public/');
  console.log('🔍 Upload these files to test different risk levels:');
  console.log('   - malicious-demo.txt (HIGH RISK)');
  console.log('   - suspicious-archive.txt (MEDIUM RISK)');
  console.log('   - normal-document.txt (LOW RISK)');
  console.log('   - executable-like.txt (HIGH RISK)');
  
  return files;
}

// Run the script
if (require.main === module) {
  createTestFiles();
}

module.exports = { createTestFiles }; 