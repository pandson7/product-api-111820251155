# Product API Architecture Diagrams

This directory contains AWS architecture diagrams generated from the technical design specifications in `specs/design.md`.

## Generated Diagrams

### 1. Product API Architecture (`product-api-architecture.png`)
- **Purpose**: High-level overview of the serverless architecture
- **Components**: 
  - API Client → API Gateway → Lambda Function → DynamoDB
  - Global Secondary Indexes (Category and Brand)
  - CloudWatch monitoring
- **Flow**: Left-to-right data flow showing the main request path

### 2. Product API Detailed Flow (`product-api-detailed-flow.png`)
- **Purpose**: Detailed view of API endpoints and internal function handlers
- **Components**:
  - API Gateway with specific endpoints (GET /products, GET /products/{id})
  - Lambda function with individual handler functions (listProducts, getProduct)
  - DynamoDB table with GSI indexes
  - CloudWatch Logs integration
- **Flow**: Top-to-bottom flow showing endpoint-specific routing

### 3. Product API Deployment Architecture (`product-api-deployment.png`)
- **Purpose**: Infrastructure deployment view using AWS CDK
- **Components**:
  - CDK Stack containing all resources
  - IAM Role for Lambda execution
  - Complete resource relationships
- **Flow**: Shows deployment structure and resource dependencies

## Architecture Summary

The Product API follows a serverless architecture pattern with:

- **API Gateway**: REST API with two endpoints for product operations
- **Lambda Function**: Node.js 18.x runtime handling all API operations
- **DynamoDB**: NoSQL database with GSI indexes for efficient filtering
- **CloudWatch**: Logging and monitoring
- **IAM**: Proper role-based access control

## Key Features

- Serverless and auto-scaling
- Cost-effective with on-demand billing
- Global Secondary Indexes for efficient querying
- Comprehensive logging and monitoring
- Infrastructure as Code with AWS CDK

## File Locations

All diagrams are saved as PNG files in this directory:
- `/home/pandson/echo-architect-artifacts/product-api-111820251155/generated-diagrams/generated-diagrams/`
