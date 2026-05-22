import fetch from 'node-fetch';

const testAPI = async () => {
  try {
    console.log('Testing products API...');
    const response = await fetch('http://localhost:4000/api/products');
    const data = await response.json();
    console.log(`✅ API working! Found ${data.length} products`);
    console.log('First product:', data[0].name);
  } catch (error) {
    console.log('❌ API error:', error.message);
  }
};

testAPI();