@Library('bawadev/kamal-deployment@main') _

// Jenkinsfile for Locked
// Type: E-commerce (Neo4j + MinIO)
// Infrastructure: Managed via Kamal accessories
//
// This file lives in the Locked repository and delegates to
// the kamal-deployment pipeline library for actual deployment logic

deploySupabaseApp(
    appName:      'locked',
    sourceRepo:   'bawadev/Locked',
    dockerImage:  'bawadev/locked',
    containerPort: '3000',
    kamalConfig:  'apps/locked/deploy.yml',
    domains:      [
        dev:  'dev.locked.example.com',
        prod: 'locked.example.com'
    ],
    skipBuild:    true  // Image is already built in Jenkins, use kamal redeploy
)
