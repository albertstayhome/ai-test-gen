# ai-test-gen

A zero-dependency CLI tool that uses the Gemini API to generate complete unit test files for your source code.

## Usage

Set your Gemini API key in your environment variables:

```bash
export GEMINI_API_KEY="your_api_key_here"
```

Run the tool without installing it using `npx`:

```bash
npx github:albertstayhome/ai-test-gen index.js
```

This will read `index.js`, call the Gemini API, and generate an `index.test.js` file in the same directory.

## Support

?? Support the creator: [https://polar.sh/albertstayhome](https://polar.sh/albertstayhome)
