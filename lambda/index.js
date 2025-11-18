const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, ScanCommand, GetCommand, QueryCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({ region: process.env.AWS_REGION });
const docClient = DynamoDBDocumentClient.from(client);

const TABLE_NAME = process.env.PRODUCTS_TABLE_NAME;

const createResponse = (statusCode, body) => ({
  statusCode,
  headers: {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Amz-Date, Authorization, X-Api-Key',
  },
  body: JSON.stringify({
    success: statusCode < 400,
    data: statusCode < 400 ? body : undefined,
    error: statusCode >= 400 ? body : undefined,
    timestamp: new Date().toISOString(),
  }),
});

const validateProductId = (productId) => {
  if (!productId || typeof productId !== 'string' || productId.trim().length === 0) {
    return false;
  }
  return true;
};

const listProducts = async (queryParams) => {
  try {
    const { category, brand } = queryParams || {};
    
    let command;
    let items = [];

    if (category && brand) {
      // Query by category first, then filter by brand
      const categoryCommand = new QueryCommand({
        TableName: TABLE_NAME,
        IndexName: 'category-index',
        KeyConditionExpression: 'category = :category',
        ExpressionAttributeValues: {
          ':category': category,
        },
      });
      
      const categoryResult = await docClient.send(categoryCommand);
      items = categoryResult.Items.filter(item => item.brand === brand);
    } else if (category) {
      command = new QueryCommand({
        TableName: TABLE_NAME,
        IndexName: 'category-index',
        KeyConditionExpression: 'category = :category',
        ExpressionAttributeValues: {
          ':category': category,
        },
      });
      
      const result = await docClient.send(command);
      items = result.Items;
    } else if (brand) {
      command = new QueryCommand({
        TableName: TABLE_NAME,
        IndexName: 'brand-index',
        KeyConditionExpression: 'brand = :brand',
        ExpressionAttributeValues: {
          ':brand': brand,
        },
      });
      
      const result = await docClient.send(command);
      items = result.Items;
    } else {
      command = new ScanCommand({
        TableName: TABLE_NAME,
      });
      
      const result = await docClient.send(command);
      items = result.Items;
    }

    return createResponse(200, items || []);
  } catch (error) {
    console.error('Error listing products:', error);
    return createResponse(500, {
      code: 'INTERNAL_ERROR',
      message: 'Failed to retrieve products',
      details: error.message,
    });
  }
};

const getProduct = async (productId) => {
  try {
    if (!validateProductId(productId)) {
      return createResponse(400, {
        code: 'INVALID_PRODUCT_ID',
        message: 'Product ID is required and must be a valid string',
        details: { productId },
      });
    }

    const command = new GetCommand({
      TableName: TABLE_NAME,
      Key: {
        product_id: productId,
      },
    });

    const result = await docClient.send(command);

    if (!result.Item) {
      return createResponse(404, {
        code: 'PRODUCT_NOT_FOUND',
        message: `Product with ID ${productId} not found`,
        details: { productId },
      });
    }

    return createResponse(200, result.Item);
  } catch (error) {
    console.error('Error getting product:', error);
    return createResponse(500, {
      code: 'INTERNAL_ERROR',
      message: 'Failed to retrieve product',
      details: error.message,
    });
  }
};

exports.handler = async (event) => {
  console.log('Event:', JSON.stringify(event, null, 2));

  try {
    const { httpMethod, resource, pathParameters, queryStringParameters } = event;

    if (httpMethod === 'GET') {
      if (resource === '/products') {
        return await listProducts(queryStringParameters);
      } else if (resource === '/products/{id}' && pathParameters?.id) {
        return await getProduct(pathParameters.id);
      }
    }

    return createResponse(404, {
      code: 'NOT_FOUND',
      message: 'Endpoint not found',
      details: { method: httpMethod, resource },
    });
  } catch (error) {
    console.error('Handler error:', error);
    return createResponse(500, {
      code: 'INTERNAL_ERROR',
      message: 'Internal server error',
      details: error.message,
    });
  }
};
