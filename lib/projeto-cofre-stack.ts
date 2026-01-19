import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as s3 from 'aws-cdk-lib/aws-s3'; // Importando a ferramenta S3

export class ProjetoCofreStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // --- AQUI É ONDE A MÁGICA ACONTECE ---

    // Criando o Balde (Bucket S3)
    const meuCofre = new s3.Bucket(this, 'CofreDoLima', {
      versioned: true, // Liga o histórico de versões (backup)
      removalPolicy: cdk.RemovalPolicy.DESTROY, // Limpa tudo se deletar a stack
      autoDeleteObjects: true // Autoriza apagar arquivos pra não travar
    });

    // Mostra o nome do balde no final
    new cdk.CfnOutput(this, 'NomeDoCofre', {
      value: meuCofre.bucketName
    });
  }
}