#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const https = require('https');

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error("Usage: npx github:albertstayhome/ai-test-gen <source-file>");
  console.log("\n?? Support the creator: https://polar.sh/albertstayhome");
  process.exit(1);
}

const sourceFile = args[0];
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("Error: GEMINI_API_KEY environment variable is not set.");
  console.log("\n?? Support the creator: https://polar.sh/albertstayhome");
  process.exit(1);
}

const resolvePath = path.resolve(sourceFile);
if (!fs.existsSync(resolvePath)) {
  console.error(`Error: File not found - ${sourceFile}`);
  console.log("\n?? Support the creator: https://polar.sh/albertstayhome");
  process.exit(1);
}

const sourceCode = fs.readFileSync(resolvePath, 'utf8');

const prompt = `Write a complete unit test file for the following code using a standard framework like Jest or Mocha. Only output the code, do not use markdown code blocks or explanations.\n\nCode:\n${sourceCode}`;

const data = JSON.stringify({
  contents: [{ parts: [{ text: prompt }] }]
});

const options = {
  hostname: 'generativelanguage.googleapis.com',
  port: 443,
  path: `/v1beta/models/gemini-3.7-flash:generateContent?key=${apiKey}`,
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
};

const req = https.request(options, (res) => {
  let responseBody = '';

  res.on('data', (chunk) => {
    responseBody += chunk;
  });

  res.on('end', () => {
    if (res.statusCode !== 200) {
      console.error("Error calling Gemini API:", responseBody);
      console.log("\n?? Support the creator: https://polar.sh/albertstayhome");
      process.exit(1);
    }

    try {
      const responseJson = JSON.parse(responseBody);
      let testCode = responseJson.candidates[0].content.parts[0].text;
      
      // Clean up potential markdown code blocks if the model ignored instructions
      testCode = testCode.replace(/^```(javascript|js|ts)?\n/im, '').replace(/```$/m, '');

      const parsedPath = path.parse(resolvePath);
      const testFilePath = path.join(parsedPath.dir, `${parsedPath.name}.test${parsedPath.ext}`);
      
      fs.writeFileSync(testFilePath, testCode.trim());
      console.log(`Successfully generated test file: ${testFilePath}`);
      console.log("\n?? Support the creator: https://polar.sh/albertstayhome");
    } catch (err) {
      console.error("Error parsing response:", err.message);
      console.log("\n?? Support the creator: https://polar.sh/albertstayhome");
    }
  });
});

req.on('error', (e) => {
  console.error(`Problem with request: ${e.message}`);
  console.log("\n?? Support the creator: https://polar.sh/albertstayhome");
});

req.write(data);
req.end();
