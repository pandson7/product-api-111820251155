# Product API - AWS Serverless Application

A serverless REST API for product management built with AWS CDK, Lambda, and DynamoDB.

## Architecture Overview

This application provides a complete serverless product management API with the following features:
- RESTful API endpoints for product CRUD operations
- AWS Lambda functions for business logic
- DynamoDB for data persistence
- API Gateway for HTTP routing
- Infrastructure as Code using AWS CDK

## Project Structure

```
├── cdk/                    # AWS CDK infrastructure code
│   ├── lib/               # CDK stack definitions
│   ├── bin/               # CDK app entry point
│   └── test/              # Infrastructure tests
├── lambda/                # Lambda function code
│   ├── index.js           # Main Lambda handler
│   └── add-sample-data.js # Sample data utility
├── generated-diagrams/    # Architecture diagrams
├── specs/                 # Requirements and design docs
├── pricing/              # Cost analysis reports
└── deploy.sh             # Deployment script
```

## API Endpoints

- `GET /products` - List all products
- `GET /products/{id}` - Get product by ID
- `POST /products` - Create new product
- `PUT /products/{id}` - Update product
- `DELETE /products/{id}` - Delete product

## Prerequisites

- Node.js 18.x or later
- AWS CLI configured
- AWS CDK CLI installed (`npm install -g aws-cdk`)

## Deployment

1. Install dependencies:
```bash
cd cdk
npm install
```

2. Deploy the infrastructure:
```bash
./deploy.sh
```

Or manually:
```bash
cd cdk
cdk bootstrap
cdk deploy
```

## Lambda Function

The Lambda function handles all API operations with proper error handling and CORS support. It includes:
- Input validation
- DynamoDB operations
- Error handling
- CORS headers

## Cost Analysis

See the `pricing/` directory for detailed cost analysis and optimization recommendations.

## Architecture Diagrams

Visual representations of the system architecture are available in the `generated-diagrams/` directory:
- System architecture overview
- Detailed data flow
- Deployment diagram

## Development

To run tests:
```bash
cd cdk
npm test
```

## License

This project is licensed under the MIT License.
