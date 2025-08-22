const fs = require('fs');
const path = require('path');

// Create a realistic malicious demo file
function createMaliciousDemo() {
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

=== TECHNICAL DETAILS ===
- File size: 2.5MB
- Type: Executable disguised as text
- Contains: Malware signatures
- Encryption: AES-256 detected
- Compression: LZMA algorithm
- Hidden streams: 3 detected

=== RISK ASSESSMENT ===
RISK LEVEL: CRITICAL
- Multiple threat indicators
- Encrypted content
- Suspicious patterns
- High probability of malware
- Immediate quarantine recommended

=== METADATA ===
Created: 2024-01-15 14:30:22
Modified: 2024-01-15 14:35:18
Accessed: 2024-01-15 14:40:45
Author: Unknown
Software: Suspicious Tool v2.1
Description: High-risk file with multiple threat indicators

=== WARNINGS ===
1. File contains encrypted sections
2. Suspicious file headers detected
3. Multiple malware signatures found
4. Unusual compression algorithm
5. Hidden data streams present
6. File size inconsistent with type
7. Suspicious creation patterns
8. Multiple security violations

=== ERRORS ===
1. Cannot fully analyze encrypted content
2. File structure corrupted
3. Multiple integrity violations
4. Security scan incomplete due to encryption

=== RECOMMENDATIONS ===
1. IMMEDIATE QUARANTINE REQUIRED
2. Do not open or execute this file
3. Run full system scan
4. Contact security team
5. Review system logs
6. Check for other suspicious files
7. Update antivirus definitions
8. Monitor system behavior

=== HASH VALUES ===
MD5: a1b2c3d4e5f678901234567890123456
SHA256: 1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef

=== TIMELINE ===
14:30:22 - File created
14:35:18 - File modified (encryption applied)
14:40:45 - File accessed (suspicious activity)
14:45:00 - Security scan initiated
14:45:30 - Multiple threats detected
14:46:00 - Risk assessment: CRITICAL

END OF MALICIOUS DEMO FILE`;

  // Create the file
  const filePath = path.join(__dirname, '..', 'public', 'malicious-demo.txt');
  fs.writeFileSync(filePath, maliciousContent);
  
  console.log('✅ Malicious demo file created successfully!');
  console.log(`📁 Location: ${filePath}`);
  console.log('🔍 You can now upload this file to test the analysis system');
  
  return filePath;
}

// Run the script
if (require.main === module) {
  createMaliciousDemo();
}

module.exports = { createMaliciousDemo }; 