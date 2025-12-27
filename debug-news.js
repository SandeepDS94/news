const axios = require('axios');

async function test() {
    try {
        const res = await axios.get('http://localhost:3000/api/news?endpoint=top-headlines');
        console.log('Success:', res.data.length, 'articles');
    } catch (err) {
        if (err.response) {
            console.log('Status:', err.response.status);
            console.log('Data:', err.response.data);
        } else {
            console.log('Error:', err.message);
        }
    }
}

test();
