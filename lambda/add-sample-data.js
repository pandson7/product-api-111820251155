const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({ region: 'us-east-1' });
const docClient = DynamoDBDocumentClient.from(client);

const TABLE_NAME = 'Products-111820251155';

const sampleProducts = [
  {
    product_id: 'PROD001',
    name: 'Wireless Headphones',
    category: 'Electronics',
    brand: 'TechBrand',
    attributes: {
      price: 99.99,
      description: 'High-quality wireless headphones with noise cancellation',
      specifications: {
        battery_life: '20 hours',
        connectivity: 'Bluetooth 5.0',
        weight: '250g'
      },
      availability: true,
      color: 'Black'
    }
  },
  {
    product_id: 'PROD002',
    name: 'Smart Watch',
    category: 'Electronics',
    brand: 'FitTech',
    attributes: {
      price: 199.99,
      description: 'Advanced fitness tracking smartwatch',
      specifications: {
        battery_life: '7 days',
        display: 'AMOLED',
        water_resistance: '5ATM'
      },
      availability: true,
      color: 'Silver'
    }
  },
  {
    product_id: 'PROD003',
    name: 'Running Shoes',
    category: 'Sports',
    brand: 'RunFast',
    attributes: {
      price: 129.99,
      description: 'Lightweight running shoes for professional athletes',
      specifications: {
        material: 'Mesh and synthetic',
        sole_type: 'Rubber',
        weight: '280g'
      },
      availability: true,
      sizes: ['8', '9', '10', '11', '12']
    }
  },
  {
    product_id: 'PROD004',
    name: 'Coffee Maker',
    category: 'Home',
    brand: 'BrewMaster',
    attributes: {
      price: 79.99,
      description: 'Automatic drip coffee maker with programmable timer',
      specifications: {
        capacity: '12 cups',
        power: '900W',
        material: 'Stainless steel'
      },
      availability: false,
      warranty: '2 years'
    }
  },
  {
    product_id: 'PROD005',
    name: 'Gaming Mouse',
    category: 'Electronics',
    brand: 'GamePro',
    attributes: {
      price: 59.99,
      description: 'High-precision gaming mouse with RGB lighting',
      specifications: {
        dpi: '16000',
        buttons: '8',
        connectivity: 'USB-C'
      },
      availability: true,
      color: 'RGB'
    }
  }
];

async function addSampleData() {
  console.log('Adding sample data to DynamoDB table...');
  
  for (const product of sampleProducts) {
    try {
      const command = new PutCommand({
        TableName: TABLE_NAME,
        Item: product
      });
      
      await docClient.send(command);
      console.log(`Added product: ${product.product_id} - ${product.name}`);
    } catch (error) {
      console.error(`Error adding product ${product.product_id}:`, error);
    }
  }
  
  console.log('Sample data added successfully!');
}

addSampleData().catch(console.error);
