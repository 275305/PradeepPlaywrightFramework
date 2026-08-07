def call(Map config = [:]) {
    def browser = config.browser ?: 'chromium'
    def tag = config.tag ?: '@smoke'
    def env = config.env ?: 'local'
    def workers = config.workers ?: '1'
    def retry = config.retry ?: true

    pipeline {
        agent any
        parameters {
            string(name: 'BROWSER', defaultValue: browser, description: 'Browser to execute')
            string(name: 'TAG', defaultValue: tag, description: 'Cucumber tag')
            string(name: 'ENV', defaultValue: env, description: 'Environment')
            string(name: 'WORKERS', defaultValue: workers, description: 'Parallel workers')
            booleanParam(name: 'RETRY', defaultValue: retry, description: 'Retry failed jobs')
        }
        stages {
            stage('Checkout') { steps { checkout scm } }
            stage('Install') { steps { sh 'npm ci' } }
            stage('Browsers') { steps { sh 'npx playwright install' } }
            stage('Build') { steps { sh 'npm run build' } }
            stage('Lint') { steps { sh 'npm run lint' } }
            stage('Execute') { steps { sh 'npm test' } }
            stage('Reports') { steps { sh 'npm run allure:generate' } }
        }
    }
}
