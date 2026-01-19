#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { ProjetoCofreStack } from '../lib/projeto-cofre-stack';

const app = new cdk.App();
new ProjetoCofreStack(app, 'ProjetoCofreStack', {
  env: { 
    account: process.env.CDK_DEFAULT_ACCOUNT, 
    region: process.env.CDK_DEFAULT_REGION 
  },
});