const { GoogleGenerativeAI } = require('@google/generative-ai');

// 4th Key provided by user
const GEMINI_API_KEY = 'AIzaSyBjf6C5lIXqTlQdvz8hDcE5rqLxMoZBdGw';

async function testModel(modelName) {
    console.log(`\nTesting Model: ${modelName}`);
    try {
        const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent('Hi');
        console.log(`SUCCESS [${modelName}]:`, await result.response.text());
        return true;
    } catch (err) {
        console.log(`FAILED [${modelName}]:`, err.status || err.message);
        return false;
    }
}

async function run() {
    // User asked for "2-5 flash", likely meaning 1.5-flash or 2.0-flash-exp
    await testModel('gemini-1.5-flash');
    await testModel('gemini-2.0-flash-exp');
    await testModel('gemini-1.5-pro');
}

run();
