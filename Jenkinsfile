pipeline {
    agent {
        docker {
            image 'mcr.microsoft.com/playwright:v1.63.0-noble'
        }
    }

    options {
        skipDefaultCheckout(true)
    }

    parameters {
        string(
            name: 'SHARD_COUNT',
            defaultValue: '2',
            description: 'Number of parallel Playwright shards'
        )
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Run Playwright tests') {
            steps {
                script {
                    def shardCountText = params.SHARD_COUNT?.trim()
                    if (!(shardCountText ==~ /^[1-9][0-9]*$/)) {
                        error('SHARD_COUNT must be a positive integer.')
                    }

                    int shardCount = shardCountText.toInteger()
                    def shardStages = [:]
                    for (int shardIndex = 1; shardIndex <= shardCount; shardIndex++) {
                        def currentShard = shardIndex
                        shardStages["Shard ${currentShard} of ${shardCount}"] = {
                            stage("Shard ${currentShard} of ${shardCount}") {
                                withEnv(["PLAYWRIGHT_HTML_OUTPUT_DIR=playwright-report/shard-${currentShard}"]) {
                                    sh "npx playwright test --grep '@regression' --shard=${currentShard}/${shardCount} --output=test-results/shard-${currentShard}"
                                }
                            }
                        }
                    }

                    parallel shardStages
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**, test-results/**', allowEmptyArchive: true
        }
    }
}
