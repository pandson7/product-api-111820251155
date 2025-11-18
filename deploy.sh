#!/bin/bash

# Set environment variables
export CDK_DEFAULT_ACCOUNT=$(aws sts get-caller-identity --query Account --output text)
export CDK_DEFAULT_REGION=us-east-1

echo "Account: $CDK_DEFAULT_ACCOUNT"
echo "Region: $CDK_DEFAULT_REGION"

# Navigate to CDK directory
cd cdk

# Build the project
npm run build

# Deploy the stack
npx cdk deploy ProductApiStack111820251155 --require-approval never --verbose

echo "Deployment completed"
