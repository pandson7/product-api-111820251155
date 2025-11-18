#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { ProductApiStack111820251155 } from '../lib/cdk-stack';

const app = new cdk.App();
new ProductApiStack111820251155(app, 'ProductApiStack111820251155', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
});
