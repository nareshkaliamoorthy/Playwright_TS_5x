pipeline {
    agent {
        docker {
            image 'mcr.microsoft.com/playwright:v1.63.0-noble'
        }
    }

    options {
        skipDefaultCheckout(true)
    }

    environment {
        CI = 'true'
    }

    parameters {
        choice(
            name: 'TEST_SUITE',
            choices: ['UI', 'API', 'ALL', 'CUSTOM'],
            description: 'Select the Playwright test suite'
        )
        string(
            name: 'CUSTOM_GREP',
            defaultValue: '@regression',
            description: 'Playwright grep pattern used when TEST_SUITE is CUSTOM'
        )
        choice(
            name: 'BROWSER',
            choices: ['chromium', 'firefox', 'webkit'],
            description: 'Browser project to run'
        )
        choice(
            name: 'RUN_MODE',
            choices: ['headless', 'headed'],
            description: 'Run browser headless or headed (headed uses Xvfb)'
        )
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

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Install Playwright Browsers & Dependencies') {
            steps {
                withCredentials([file(credentialsId: '.env file', variable: 'PLAYWRIGHT_ENV_FILE')]) {
                    withEnv(["BROWSER=${params.BROWSER}"]) {
                        sh '''
                            cp "$PLAYWRIGHT_ENV_FILE" .env
                            npx playwright install --with-deps "$BROWSER"
                        '''
                    }
                }
            }
        }

        stage('Prepare Shard Reports') {
            steps {
                sh '''
                    if [ -d blob-reports ]; then
                        find blob-reports -mindepth 1 -maxdepth 1 -exec rm -rf {} +
                    fi
                    mkdir -p blob-reports
                '''
            }
        }

        stage('Run Playwright Tests') {
            steps {
                script {
                    def shardCountText = params.SHARD_COUNT?.trim()
                    if (!(shardCountText ==~ /^[1-9][0-9]*$/)) {
                        error('SHARD_COUNT must be a positive integer.')
                    }

                    def grepPattern
                    switch (params.TEST_SUITE) {
                        case 'UI':
                            grepPattern = '@regression'
                            break
                        case 'API':
                            grepPattern = '@api|@smokeapi|@smokeai'
                            break
                        case 'ALL':
                            grepPattern = '.*'
                            break
                        case 'CUSTOM':
                            grepPattern = params.CUSTOM_GREP?.trim()
                            if (!grepPattern) {
                                error('CUSTOM_GREP cannot be empty when TEST_SUITE is CUSTOM.')
                            }
                            break
                        default:
                            error("Unsupported test suite: ${params.TEST_SUITE}")
                    }

                    int shardCount = shardCountText.toInteger()
                    def shardStages = [:]
                    for (int shardIndex = 1; shardIndex <= shardCount; shardIndex++) {
                        def currentShard = shardIndex
                        shardStages["Shard ${currentShard} of ${shardCount}"] = {
                            stage("Shard ${currentShard} of ${shardCount}") {
                                withEnv([
                                    "TEST_GREP=${grepPattern}",
                                    "PLAYWRIGHT_BROWSER=${params.BROWSER}",
                                    "PLAYWRIGHT_MODE=${params.RUN_MODE}",
                                    "PLAYWRIGHT_HTML_OUTPUT_DIR=playwright-report/shard-${currentShard}",
                                    "PLAYWRIGHT_JUNIT_OUTPUT_FILE=test-results/shard-${currentShard}/junit.xml",
                                    "ALLURE_RESULTS_DIR=allure-results/shard-${currentShard}",
                                    "PLAYWRIGHT_BLOB_OUTPUT_DIR=blob-reports/shard-${currentShard}",
                                    "CURRENT_SHARD=${currentShard}",
                                    "SHARD_COUNT=${shardCount}"
                                ]) {
                                    sh '''
                                        mkdir -p "test-results/shard-$CURRENT_SHARD"
                                        if [ "$PLAYWRIGHT_MODE" = "headed" ]; then
                                            xvfb-run -a npx playwright test \
                                                --grep "$TEST_GREP" \
                                                --project="$PLAYWRIGHT_BROWSER" \
                                                --shard="$CURRENT_SHARD/$SHARD_COUNT" \
                                                --output="test-results/shard-$CURRENT_SHARD" \
                                                --headed
                                        else
                                            npx playwright test \
                                                --grep "$TEST_GREP" \
                                                --project="$PLAYWRIGHT_BROWSER" \
                                                --shard="$CURRENT_SHARD/$SHARD_COUNT" \
                                                --output="test-results/shard-$CURRENT_SHARD"
                                        fi
                                    '''
                                }
                            }
                        }
                    }

                    catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                        parallel shardStages
                    }
                }
            }
        }

        stage('Merge Shard Reports') {
            when {
                always()
            }
            steps {
                script {
                    def hasBlobReports = sh(
                        script: "find blob-reports -type f -name '*.zip' -print -quit 2>/dev/null | grep -q .",
                        returnStatus: true
                    ) == 0

                    if (hasBlobReports) {
                        sh '''
                            mkdir -p blob-reports/merged-input
                            find blob-reports -mindepth 2 -maxdepth 2 -type f -name '*.zip' \
                                ! -path 'blob-reports/merged-input/*' \
                                -exec cp {} blob-reports/merged-input/ \\;
                        '''
                        withEnv(['PLAYWRIGHT_HTML_OUTPUT_DIR=playwright-report/merged']) {
                            sh 'npx playwright merge-reports --reporter html --config=playwright.config.ts blob-reports/merged-input'
                        }
                    } else {
                        echo 'No Playwright blob reports were generated; skipping report merge.'
                    }
                }
            }
        }

        stage('Post Actions') {
            when {
                always()
            }
            steps {
                script {
                    try {
                        junit testResults: 'test-results/**/junit.xml', allowEmptyResults: true
                        archiveArtifacts(
                            artifacts: 'playwright-report/**, test-results/**, allure-results/**, blob-reports/**',
                            allowEmptyArchive: true
                        )

                        sh '''
                            mkdir -p allure-results
                            find allure-results -mindepth 2 -type f -exec cp -n {} allure-results/ \\;
                        '''
                        def hasAllureResults = sh(
                            script: "find allure-results -type f -name '*-result.json' -print -quit | grep -q .",
                            returnStatus: true
                        ) == 0
                        if (hasAllureResults) {
                            allure includeProperties: false, results: [[path: 'allure-results']]
                        } else {
                            echo 'No Allure results were generated; skipping Allure publication.'
                        }
                    } finally {
                        sh '''
                            if [ -d allure-results ]; then
                                find allure-results -mindepth 1 -delete
                            fi
                            rm -f .env
                        '''
                    }
                }
            }
        }

        stage('Email Notifications') {
            when {
                always()
            }
            steps {
                emailext(
                    subject: "${currentBuild.currentResult}: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                    body: """Build status: ${currentBuild.currentResult}
Build: ${env.BUILD_URL}
JUnit report: ${env.BUILD_URL}testReport/
Allure report: ${env.BUILD_URL}allure/
Archived reports: ${env.BUILD_URL}artifact/""",
                    recipientProviders: [developers(), requestor()]
                )
            }
        }
    }
}
